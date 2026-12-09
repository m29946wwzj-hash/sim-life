(function () {
  "use strict";

  const BUILD = 2;
  const SAVE_PREFIX = "lifeSimV2_slot_";
  const AUTOSAVE_KEY = "lifeSimV2_auto";
  const AGE_KEY = "lifeSimV2_ageOK";
  const SETTINGS_KEY = "lifeSimV2_settings";

  /** @type {Record<string, {name:string,capital:string,currency:string,culture:string,nations:string[],cities:string[]}>} */
  const COUNTRIES = {
    ru: { name: "Россия", capital: "Москва", currency: "RUB", culture: "slavic", nations: ["русские", "чеченцы", "татары", "башкиры", "армяне", "другие"], cities: ["Москва", "Санкт-Петербург", "Казань", "Новосибирск", "Екатеринбург", "Нижний Новгород", "Самара", "Ростов-на-Дону", "Уфа", "Красноярск", "Воронеж", "Пермь", "Волгоград", "Краснодар", "Грозный", "Махачкала", "Сочи"] },
    ua: { name: "Украина", capital: "Киев", currency: "UAH", culture: "slavic", nations: ["украинцы", "русские", "другие"], cities: ["Киев", "Харьков", "Одесса", "Днепр", "Львов"] },
    by: { name: "Беларусь", capital: "Минск", currency: "BYN", culture: "slavic", nations: ["белорусы", "русские"], cities: ["Минск", "Гомель", "Брест", "Витебск"] },
    kz: { name: "Казахстан", capital: "Астана", currency: "KZT", culture: "turkic", nations: ["казахи", "русские", "узбеки"], cities: ["Астана", "Алматы", "Шымкент", "Караганда"] },
    uz: { name: "Узбекистан", capital: "Ташкент", currency: "UZS", culture: "turkic", nations: ["узбеки", "русские", "таджики"], cities: ["Ташкент", "Самарканд", "Бухара"] },
    am: { name: "Армения", capital: "Ереван", currency: "AMD", culture: "caucasian", nations: ["армяне"], cities: ["Ереван", "Гюмри"] },
    az: { name: "Азербайджан", capital: "Баку", currency: "AZN", culture: "turkic", nations: ["азербайджанцы"], cities: ["Баку", "Гянджа"] },
    ge: { name: "Грузия", capital: "Тбилиси", currency: "GEL", culture: "caucasian", nations: ["грузины"], cities: ["Тбилиси", "Батуми"] },
    tr: { name: "Турция", capital: "Анкара", currency: "TRY", culture: "turkic", nations: ["турки", "курды"], cities: ["Стамбул", "Анкара", "Измир", "Анталья"] },
    de: { name: "Германия", capital: "Берлин", currency: "EUR", culture: "germanic", nations: ["немцы", "турки"], cities: ["Берлин", "Мюнхен", "Гамбург", "Франкфурт", "Кёльн"] },
    fr: { name: "Франция", capital: "Париж", currency: "EUR", culture: "latin", nations: ["французы"], cities: ["Париж", "Марсель", "Лион", "Тулуза"] },
    it: { name: "Италия", capital: "Рим", currency: "EUR", culture: "latin", nations: ["итальянцы"], cities: ["Рим", "Милан", "Неаполь", "Флоренция"] },
    es: { name: "Испания", capital: "Мадрид", currency: "EUR", culture: "latin", nations: ["испанцы", "каталонцы"], cities: ["Мадрид", "Барселона", "Валенсия", "Севилья"] },
    gb: { name: "Великобритания", capital: "Лондон", currency: "GBP", culture: "anglo", nations: ["англичане", "шотландцы"], cities: ["Лондон", "Манчестер", "Бирмингем", "Эдинбург"] },
    us: { name: "США", capital: "Вашингтон", currency: "USD", culture: "anglo", nations: ["американцы"], cities: ["Нью-Йорк", "Лос-Анджелес", "Чикаго", "Хьюстон", "Филадельфия"] },
    ca: { name: "Канада", capital: "Оттава", currency: "CAD", culture: "anglo", nations: ["канадцы"], cities: ["Торонто", "Монреаль", "Ванкувер"] },
    cn: { name: "Китай", capital: "Пекин", currency: "CNY", culture: "east_asian", nations: ["хань", "другие"], cities: ["Пекин", "Шанхай", "Гуанчжоу", "Шэньчжэнь"] },
    jp: { name: "Япония", capital: "Токио", currency: "JPY", culture: "east_asian", nations: ["японцы"], cities: ["Токио", "Осака", "Йокогама", "Нагоя"] },
    kr: { name: "Южная Корея", capital: "Сеул", currency: "KRW", culture: "east_asian", nations: ["корейцы"], cities: ["Сеул", "Пусан", "Инчхон"] },
    in: { name: "Индия", capital: "Нью-Дели", currency: "INR", culture: "indic", nations: ["хиндустанцы", "бенгальцы", "тамилы", "другие"], cities: ["Мумбаи", "Дели", "Бангалор", "Калькутта", "Ченнаи"] },
    br: { name: "Бразилия", capital: "Бразилиа", currency: "BRL", culture: "latin", nations: ["бразильцы"], cities: ["Сан-Паулу", "Рио-де-Жанейро", "Бразилиа"] },
    mx: { name: "Мексика", capital: "Мехико", currency: "MXN", culture: "latin", nations: ["мексиканцы"], cities: ["Мехико", "Гвадалахара", "Монтеррей"] },
    pl: { name: "Польша", capital: "Варшава", currency: "PLN", culture: "slavic", nations: ["поляки"], cities: ["Варшава", "Краков", "Вроцлав", "Гданьск"] },
    se: { name: "Швеция", capital: "Стокгольм", currency: "SEK", culture: "germanic", nations: ["шведы"], cities: ["Стокгольм", "Гётеборг"] },
    no: { name: "Норвегия", capital: "Осло", currency: "NOK", culture: "germanic", nations: ["норвежцы"], cities: ["Осло", "Берген"] },
    fi: { name: "Финляндия", capital: "Хельсинки", currency: "EUR", culture: "finnic", nations: ["финны"], cities: ["Хельсинки", "Тампере"] },
    nl: { name: "Нидерланды", capital: "Амстердам", currency: "EUR", culture: "germanic", nations: ["нидерландцы"], cities: ["Амстердам", "Роттердам", "Гаага"] },
    eg: { name: "Египет", capital: "Каир", currency: "EGP", culture: "arabic", nations: ["египтяне", "арабы"], cities: ["Каир", "Александрия"] },
    sa: { name: "Саудовская Аравия", capital: "Эр-Рияд", currency: "SAR", culture: "arabic", nations: ["арабы"], cities: ["Эр-Рияд", "Джидда", "Мекка"] },
    ae: { name: "ОАЭ", capital: "Абу-Даби", currency: "AED", culture: "arabic", nations: ["арабы"], cities: ["Дубай", "Абу-Даби"] },
    il: { name: "Израиль", capital: "Иерусалим", currency: "ILS", culture: "hebrew", nations: ["евреи", "арабы"], cities: ["Тель-Авив", "Иерусалим", "Хайфа"] },
    ir: { name: "Иран", capital: "Тегеран", currency: "IRR", culture: "persian", nations: ["персы", "азербайджанцы"], cities: ["Тегеран", "Исфахан"] },
    au: { name: "Австралия", capital: "Канберра", currency: "AUD", culture: "anglo", nations: ["австралийцы"], cities: ["Сидней", "Мельбурн", "Брисбен"] },
    za: { name: "ЮАР", capital: "Претория", currency: "ZAR", culture: "african", nations: ["южноафриканцы"], cities: ["Йоханнесбург", "Кейптаун", "Дурбан"] },
    ng: { name: "Нигерия", capital: "Абуджа", currency: "NGN", culture: "african", nations: ["йоруба", "игбо", "хауса", "другие"], cities: ["Лагос", "Абуджа", "Кано"] },
    th: { name: "Таиланд", capital: "Бангкок", currency: "THB", culture: "southeast_asian", nations: ["тайцы"], cities: ["Бангкок", "Чиангмай", "Пхукет"] },
    vn: { name: "Вьетнам", capital: "Ханой", currency: "VND", culture: "southeast_asian", nations: ["вьеты"], cities: ["Ханой", "Хошимин"] },
    id: { name: "Индонезия", capital: "Джакарта", currency: "IDR", culture: "southeast_asian", nations: ["индонезийцы", "яванцы"], cities: ["Джакарта", "Сурабая", "Бандунг"] },
    pk: { name: "Пакистан", capital: "Исламабад", currency: "PKR", culture: "indic", nations: ["пакистанцы", "пенджабцы"], cities: ["Карачи", "Лахор", "Исламабад"] },
    bd: { name: "Бангладеш", capital: "Дакка", currency: "BDT", culture: "indic", nations: ["бенгальцы"], cities: ["Дакка", "Читтагонг"] },
    ar: { name: "Аргентина", capital: "Буэнос-Айрес", currency: "ARS", culture: "latin", nations: ["аргентинцы"], cities: ["Буэнос-Айрес", "Кордова"] },
    cl: { name: "Чили", capital: "Сантьяго", currency: "CLP", culture: "latin", nations: ["чилийцы"], cities: ["Сантьяго", "Вальпараисо"] },
    co: { name: "Колумбия", capital: "Богота", currency: "COP", culture: "latin", nations: ["колумбийцы"], cities: ["Богота", "Медельин"] },
    pe: { name: "Перу", capital: "Лима", currency: "PEN", culture: "latin", nations: ["перуанцы"], cities: ["Лима", "Арекипа"] },
    cz: { name: "Чехия", capital: "Прага", currency: "CZK", culture: "slavic", nations: ["чехи"], cities: ["Прага", "Брно"] },
    ro: { name: "Румыния", capital: "Бухарест", currency: "RON", culture: "latin", nations: ["румыны"], cities: ["Бухарест", "Клуж-Напока"] },
    hu: { name: "Венгрия", capital: "Будапешт", currency: "HUF", culture: "finnic", nations: ["венгры"], cities: ["Будапешт", "Дебрецен"] },
    gr: { name: "Греция", capital: "Афины", currency: "EUR", culture: "greek", nations: ["греки"], cities: ["Афины", "Салоники"] },
    pt: { name: "Португалия", capital: "Лиссабон", currency: "EUR", culture: "latin", nations: ["португальцы"], cities: ["Лиссабон", "Порту"] },
    ie: { name: "Ирландия", capital: "Дублин", currency: "EUR", culture: "anglo", nations: ["ирландцы"], cities: ["Дублин", "Корк"] },
    ch: { name: "Швейцария", capital: "Берн", currency: "CHF", culture: "germanic", nations: ["швейцарцы"], cities: ["Цюрих", "Женева", "Берн"] },
    at: { name: "Австрия", capital: "Вена", currency: "EUR", culture: "germanic", nations: ["австрийцы"], cities: ["Вена", "Грац"] },
    be: { name: "Бельгия", capital: "Брюссель", currency: "EUR", culture: "germanic", nations: ["бельгийцы", "фламандцы", "валлоны"], cities: ["Брюссель", "Антверпен"] },
    dk: { name: "Дания", capital: "Копенгаген", currency: "DKK", culture: "germanic", nations: ["датчане"], cities: ["Копенгаген", "Орхус"] },
    lt: { name: "Литва", capital: "Вильнюс", currency: "EUR", culture: "baltic", nations: ["литовцы"], cities: ["Вильнюс", "Каунас"] },
    lv: { name: "Латвия", capital: "Рига", currency: "EUR", culture: "baltic", nations: ["латыши", "русские"], cities: ["Рига", "Даугавпилс"] },
    ee: { name: "Эстония", capital: "Таллин", currency: "EUR", culture: "finnic", nations: ["эстонцы", "русские"], cities: ["Таллин", "Тарту"] },
    md: { name: "Молдова", capital: "Кишинёв", currency: "MDL", culture: "latin", nations: ["молдаване", "русские"], cities: ["Кишинёв", "Бельцы"] },
    kg: { name: "Кыргызстан", capital: "Бишкек", currency: "KGS", culture: "turkic", nations: ["киргизы", "узбеки", "русские"], cities: ["Бишкек", "Ош"] },
    tj: { name: "Таджикистан", capital: "Душанбе", currency: "TJS", culture: "persian", nations: ["таджики", "узбеки"], cities: ["Душанбе", "Худжанд"] },
    tm: { name: "Туркменистан", capital: "Ашхабад", currency: "TMT", culture: "turkic", nations: ["туркмены"], cities: ["Ашхабад"] },
    mn: { name: "Монголия", capital: "Улан-Батор", currency: "MNT", culture: "east_asian", nations: ["монголы"], cities: ["Улан-Батор"] },
    ph: { name: "Филиппины", capital: "Манила", currency: "PHP", culture: "southeast_asian", nations: ["филиппинцы"], cities: ["Манила", "Себу"] },
    my: { name: "Малайзия", capital: "Куала-Лумпур", currency: "MYR", culture: "southeast_asian", nations: ["малайцы", "китайцы", "индийцы"], cities: ["Куала-Лумпур", "Джохор-Бару"] },
    sg: { name: "Сингапур", capital: "Сингапур", currency: "SGD", culture: "southeast_asian", nations: ["китайцы", "малайцы", "индийцы"], cities: ["Сингапур"] },
    nz: { name: "Новая Зеландия", capital: "Веллингтон", currency: "NZD", culture: "anglo", nations: ["новозеландцы", "маори"], cities: ["Окленд", "Веллингтон"] },
    ma: { name: "Марокко", capital: "Рабат", currency: "MAD", culture: "arabic", nations: ["арабы", "берберы"], cities: ["Касабланка", "Рабат", "Марракеш"] },
    ke: { name: "Кения", capital: "Найроби", currency: "KES", culture: "african", nations: ["кенийцы"], cities: ["Найроби", "Момбаса"] },
    et: { name: "Эфиопия", capital: "Аддис-Абеба", currency: "ETB", culture: "african", nations: ["эфиопы"], cities: ["Аддис-Абеба"] },
    rs: { name: "Сербия", capital: "Белград", currency: "RSD", culture: "slavic", nations: ["сербы"], cities: ["Белград", "Нови-Сад"] },
    hr: { name: "Хорватия", capital: "Загреб", currency: "EUR", culture: "slavic", nations: ["хорваты"], cities: ["Загреб", "Сплит"] },
    bg: { name: "Болгария", capital: "София", currency: "BGN", culture: "slavic", nations: ["болгары", "турки"], cities: ["София", "Пловдив", "Варна"] },
    sk: { name: "Словакия", capital: "Братислава", currency: "EUR", culture: "slavic", nations: ["словаки"], cities: ["Братислава", "Кошице"] },
    si: { name: "Словения", capital: "Любляна", currency: "EUR", culture: "slavic", nations: ["словенцы"], cities: ["Любляна"] },
    ba: { name: "Босния и Герцеговина", capital: "Сараево", currency: "BAM", culture: "slavic", nations: ["боснийцы", "сербы", "хорваты"], cities: ["Сараево"] },
    al: { name: "Албания", capital: "Тирана", currency: "ALL", culture: "balkan", nations: ["албанцы"], cities: ["Тирана"] },
    mk: { name: "Северная Македония", capital: "Скопье", currency: "MKD", culture: "slavic", nations: ["македонцы", "албанцы"], cities: ["Скопье"] },
    me: { name: "Черногория", capital: "Подгорица", currency: "EUR", culture: "slavic", nations: ["черногорцы"], cities: ["Подгорица"] },
    cy: { name: "Кипр", capital: "Никосия", currency: "EUR", culture: "greek", nations: ["греки", "турки"], cities: ["Никосия", "Лимасол"] },
    is: { name: "Исландия", capital: "Рейкьявик", currency: "ISK", culture: "germanic", nations: ["исландцы"], cities: ["Рейкьявик"] },
    lu: { name: "Люксембург", capital: "Люксембург", currency: "EUR", culture: "germanic", nations: ["люксембуржцы"], cities: ["Люксембург"] },
    mt: { name: "Мальта", capital: "Валлетта", currency: "EUR", culture: "latin", nations: ["мальтийцы"], cities: ["Валлетта"] },
    iq: { name: "Ирак", capital: "Багдад", currency: "IQD", culture: "arabic", nations: ["арабы", "курды"], cities: ["Багдад", "Эрбиль"] },
    sy: { name: "Сирия", capital: "Дамаск", currency: "SYP", culture: "arabic", nations: ["арабы", "курды"], cities: ["Дамаск", "Алеппо"] },
    jo: { name: "Иордания", capital: "Амман", currency: "JOD", culture: "arabic", nations: ["арабы"], cities: ["Амман"] },
    lb: { name: "Ливан", capital: "Бейрут", currency: "LBP", culture: "arabic", nations: ["арабы"], cities: ["Бейрут"] },
    af: { name: "Афганистан", capital: "Кабул", currency: "AFN", culture: "persian", nations: ["пуштуны", "таджики", "хазарейцы"], cities: ["Кабул", "Герат"] },
    np: { name: "Непал", capital: "Катманду", currency: "NPR", culture: "indic", nations: ["непальцы"], cities: ["Катманду"] },
    lk: { name: "Шри-Ланка", capital: "Шри-Джаяварденепура-Котте", currency: "LKR", culture: "indic", nations: ["сингалы", "тамилы"], cities: ["Коломбо"] },
    mm: { name: "Мьянма", capital: "Нейпьидо", currency: "MMK", culture: "southeast_asian", nations: ["бирманцы"], cities: ["Янгон", "Мандалай"] },
    kh: { name: "Камбоджа", capital: "Пномпень", currency: "KHR", culture: "southeast_asian", nations: ["кхмеры"], cities: ["Пномпень"] },
    la: { name: "Лаос", capital: "Вьентьян", currency: "LAK", culture: "southeast_asian", nations: ["лао"], cities: ["Вьентьян"] },
    tw: { name: "Тайвань", capital: "Тайбэй", currency: "TWD", culture: "east_asian", nations: ["китайцы"], cities: ["Тайбэй", "Гаосюн"] },
    hk: { name: "Гонконг", capital: "Гонконг", currency: "HKD", culture: "east_asian", nations: ["китайцы"], cities: ["Гонконг"] },
    cu: { name: "Куба", capital: "Гавана", currency: "CUP", culture: "latin", nations: ["кубинцы"], cities: ["Гавана"] },
    ve: { name: "Венесуэла", capital: "Каракас", currency: "VES", culture: "latin", nations: ["венесуэльцы"], cities: ["Каракас"] },
    ec: { name: "Эквадор", capital: "Кито", currency: "USD", culture: "latin", nations: ["эквадорцы"], cities: ["Кито", "Гуаякиль"] },
    bo: { name: "Боливия", capital: "Сукре", currency: "BOB", culture: "latin", nations: ["боливийцы"], cities: ["Ла-Пас", "Санта-Крус"] },
    uy: { name: "Уругвай", capital: "Монтевидео", currency: "UYU", culture: "latin", nations: ["уругвайцы"], cities: ["Монтевидео"] },
    py: { name: "Парагвай", capital: "Асунсьон", currency: "PYG", culture: "latin", nations: ["парагвайцы"], cities: ["Асунсьон"] },
    gt: { name: "Гватемала", capital: "Гватемала", currency: "GTQ", culture: "latin", nations: ["гватемальцы"], cities: ["Гватемала"] },
    cr: { name: "Коста-Рика", capital: "Сан-Хосе", currency: "CRC", culture: "latin", nations: ["костариканцы"], cities: ["Сан-Хосе"] },
    pa: { name: "Панама", capital: "Панама", currency: "PAB", culture: "latin", nations: ["панамцы"], cities: ["Панама"] },
    do: { name: "Доминиканская Республика", capital: "Санто-Доминго", currency: "DOP", culture: "latin", nations: ["доминиканцы"], cities: ["Санто-Доминго"] },
    jm: { name: "Ямайка", capital: "Кингстон", currency: "JMD", culture: "anglo", nations: ["ямайцы"], cities: ["Кингстон"] },
    tt: { name: "Тринидад и Тобаго", capital: "Порт-оф-Спейн", currency: "TTD", culture: "anglo", nations: ["тринидадцы"], cities: ["Порт-оф-Спейн"] },
    gh: { name: "Гана", capital: "Аккра", currency: "GHS", culture: "african", nations: ["ганийцы"], cities: ["Аккра"] },
    tz: { name: "Танзания", capital: "Додома", currency: "TZS", culture: "african", nations: ["танзанийцы"], cities: ["Дар-эс-Салам", "Додома"] },
    ug: { name: "Уганда", capital: "Кампала", currency: "UGX", culture: "african", nations: ["угандийцы"], cities: ["Кампала"] },
    sn: { name: "Сенегал", capital: "Дакар", currency: "XOF", culture: "african", nations: ["сенегальцы"], cities: ["Дакар"] },
    ci: { name: "Кот-д’Ивуар", capital: "Ямусукро", currency: "XOF", culture: "african", nations: ["ивуарийцы"], cities: ["Абиджан", "Ямусукро"] },
    cm: { name: "Камерун", capital: "Яунде", currency: "XAF", culture: "african", nations: ["камерунцы"], cities: ["Яунде", "Дуала"] },
    sd: { name: "Судан", capital: "Хартум", currency: "SDG", culture: "arabic", nations: ["суданцы", "арабы"], cities: ["Хартум"] },
    dz: { name: "Алжир", capital: "Алжир", currency: "DZD", culture: "arabic", nations: ["арабы", "берберы"], cities: ["Алжир", "Оран"] },
    tn: { name: "Тунис", capital: "Тунис", currency: "TND", culture: "arabic", nations: ["арабы"], cities: ["Тунис"] },
    ly: { name: "Ливия", capital: "Триполи", currency: "LYD", culture: "arabic", nations: ["арабы"], cities: ["Триполи"] },
    ye: { name: "Йемен", capital: "Сана", currency: "YER", culture: "arabic", nations: ["арабы"], cities: ["Сана", "Аден"] },
    om: { name: "Оман", capital: "Маскат", currency: "OMR", culture: "arabic", nations: ["арабы"], cities: ["Маскат"] },
    kw: { name: "Кувейт", capital: "Эль-Кувейт", currency: "KWD", culture: "arabic", nations: ["арабы"], cities: ["Эль-Кувейт"] },
    qa: { name: "Катар", capital: "Доха", currency: "QAR", culture: "arabic", nations: ["арабы"], cities: ["Доха"] },
    bh: { name: "Бахрейн", capital: "Манама", currency: "BHD", culture: "arabic", nations: ["арабы"], cities: ["Манама"] },
    kp: { name: "КНДР", capital: "Пхеньян", currency: "KPW", culture: "east_asian", nations: ["корейцы"], cities: ["Пхеньян"] }
  };

  const NAMES = {
    slavic: {
      m: ["Александр", "Дмитрий", "Иван", "Максим", "Артём", "Сергей", "Андрей", "Павел", "Никита", "Михаил", "Егор", "Кирилл", "Роман", "Олег", "Владимир"],
      f: ["Анна", "Мария", "Елена", "Ольга", "Наталья", "Екатерина", "Ирина", "Татьяна", "Юлия", "Анастасия", "Дарья", "Полина", "Виктория", "Алина", "София"],
      l: ["Иванов", "Смирнов", "Кузнецов", "Попов", "Васильев", "Петров", "Соколов", "Михайлов", "Новиков", "Фёдоров", "Морозов", "Волков", "Алексеев", "Лебедев", "Семёнов"]
    },
    caucasian: {
      m: ["Ахмед", "Ислам", "Шамиль", "Адам", "Рамзан", "Мансур", "Армен", "Давид", "Тигран", "Георгий", "Лука", "Эмин"],
      f: ["Амина", "Медина", "Хадижат", "Зарема", "Петимат", "Асет", "Мариам", "Лилит", "Нино", "Тамар", "Айсель"],
      l: ["Кадыров", "Дудаев", "Хаджиев", "Оздамиров", "Петросян", "Акопян", "Беридзе", "Алиев", "Мамедов", "Исмаилов"]
    },
    turkic: {
      m: ["Айдар", "Руслан", "Тимур", "Марат", "Арслан", "Эмиль", "Ринат", "Булат"],
      f: ["Алина", "Лейла", "Гузель", "Динара", "Карина", "Сабина", "Эльвина"],
      l: ["Сафин", "Хакимов", "Каримов", "Ахметов", "Рахимов", "Юсупов", "Назаров"]
    },
    arabic: {
      m: ["Ахмед", "Мохаммед", "Али", "Хасан", "Омар", "Юсуф", "Ибрагим", "Халид"],
      f: ["Фатима", "Аиша", "Марьям", "Лейла", "Зайнаб", "Амина", "Сара", "Ясмин"],
      l: ["Хасан", "Али", "Хусейн", "Ахмад", "Ибрагим", "Рашид", "Насер"]
    },
    anglo: {
      m: ["James", "John", "Michael", "David", "William", "Daniel", "Matthew", "Thomas"],
      f: ["Mary", "Emily", "Emma", "Olivia", "Sophia", "Mia", "Charlotte", "Amelia"],
      l: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Wilson"]
    },
    germanic: {
      m: ["Hans", "Peter", "Thomas", "Andreas", "Stefan", "Klaus", "Michael"],
      f: ["Anna", "Maria", "Petra", "Sabine", "Claudia", "Susanne"],
      l: ["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner"]
    },
    latin: {
      m: ["Marco", "Luca", "Carlos", "Miguel", "Javier", "Matteo", "Francesco"],
      f: ["Giulia", "Sofia", "Maria", "Carmen", "Elena", "Lucia", "Ana"],
      l: ["Rossi", "Russo", "García", "Rodríguez", "Martínez", "López", "Ferrari"]
    },
    east_asian: {
      m: ["Wei", "Ming", "Hao", "Hiroshi", "Kenji", "Min-jun", "Ji-ho"],
      f: ["Ying", "Li", "Yuki", "Sakura", "Soo-jin", "Hye-jin", "Fang"],
      l: ["Wang", "Li", "Zhang", "Chen", "Kim", "Park", "Tanaka", "Suzuki", "Sato"]
    },
    indic: {
      m: ["Rahul", "Amit", "Raj", "Arjun", "Ravi", "Aditya", "Nikhil"],
      f: ["Priya", "Ananya", "Sneha", "Kavya", "Neha", "Riya", "Meera"],
      l: ["Sharma", "Patel", "Singh", "Kumar", "Gupta", "Khan", "Reddy"]
    },
    persian: {
      m: ["Реза", "Али", "Хоссейн", "Мехди", "Амир", "Фархад"],
      f: ["Захра", "Фатима", "Сара", "Лейла", "Ширин", "Наргис"],
      l: ["Хоссейни", "Ахмади", "Карими", "Резаи", "Мохаммади"]
    },
    hebrew: {
      m: ["David", "Moshe", "Noam", "Eitan", "Avi"],
      f: ["Sarah", "Rachel", "Noa", "Tamar", "Maya"],
      l: ["Cohen", "Levi", "Mizrahi", "Peretz", "Biton"]
    },
    african: {
      m: ["Chinedu", "Kwame", "Abebe", "Kofi", "Tunde", "Jabulani"],
      f: ["Amina", "Ngozi", "Thandi", "Fatou", "Zanele"],
      l: ["Okafor", "Mensah", "Bekele", "Dlamini", "Adeyemi"]
    },
    southeast_asian: {
      m: ["Minh", "Duc", "Somchai", "Andi", "Rizal"],
      f: ["Linh", "Suda", "Siti", "Putri", "Mei"],
      l: ["Nguyen", "Tran", "Wijaya", "Santoso", "Srisawat"]
    },
    greek: {
      m: ["Giorgos", "Nikos", "Dimitris", "Kostas"],
      f: ["Maria", "Eleni", "Sofia", "Georgia"],
      l: ["Papadopoulos", "Nikolaou", "Georgiou", "Ioannou"]
    },
    baltic: {
      m: ["Jonas", "Andrius", "Tomas", "Jānis"],
      f: ["Rasa", "Gabija", "Kristina", "Līga"],
      l: ["Kazlauskas", "Jankauskas", "Bērziņš", "Kalniņš"]
    },
    finnic: {
      m: ["Jukka", "Mikko", "Antti", "László"],
      f: ["Piia", "Johanna", "Zsófia", "Eszter"],
      l: ["Virtanen", "Korhonen", "Nagy", "Kovács"]
    },
    balkan: {
      m: ["Arben", "Goran", "Nikola", "Marko"],
      f: ["Arta", "Milica", "Ana", "Jelena"],
      l: ["Hoxha", "Jovanović", "Nikolić", "Ilić"]
    }
  };

  const NATION_CULTURE = {
    "чеченцы": "caucasian", "армяне": "caucasian", "грузины": "caucasian",
    "татары": "turkic", "башкиры": "turkic", "казахи": "turkic", "узбеки": "turkic", "турки": "turkic", "азербайджанцы": "turkic",
    "русские": "slavic", "украинцы": "slavic", "белорусы": "slavic", "поляки": "slavic",
    "арабы": "arabic", "евреи": "hebrew", "китайцы": "east_asian", "японцы": "east_asian", "корейцы": "east_asian"
  };

  const LOC = {
    home: { name: "Дом · прихожая", minAge: 0 },
    bedroom: { name: "Ваша комната", minAge: 0 },
    kitchen: { name: "Кухня", minAge: 0 },
    bathroom: { name: "Ванная", minAge: 0 },
    living: { name: "Гостиная", minAge: 0 },
    parents_room: { name: "Комната родителей", minAge: 0 },
    sibling_room: { name: "Комната брата/сестры", minAge: 0 },
    street: { name: "Улица", minAge: 0 },
    courtyard: { name: "Двор", minAge: 0 },
    school: { name: "Школа", minAge: 6 },
    kindergarten: { name: "Детский сад", minAge: 3 },
    university: { name: "Университет", minAge: 17 },
    work: { name: "Работа", minAge: 13 },
    shop: { name: "Продуктовый магазин", minAge: 10 },
    clothes_shop: { name: "Магазин одежды", minAge: 12 },
    electronics: { name: "Магазин техники", minAge: 12 },
    mall: { name: "Торговый центр", minAge: 10 },
    boutique: { name: "Брендовый бутик", minAge: 14 },
    market: { name: "Рынок", minAge: 10 },
    cafe: { name: "Кафе", minAge: 10 },
    restaurant: { name: "Ресторан", minAge: 14 },
    bar: { name: "Бар", minAge: 18 },
    club: { name: "Клуб", minAge: 18 },
    park: { name: "Парк", minAge: 0 },
    beach: { name: "Пляж", minAge: 0 },
    hospital: { name: "Больница", minAge: 0 },
    clinic: { name: "Поликлиника", minAge: 0 },
    pharmacy: { name: "Аптека", minAge: 10 },
    bank: { name: "Банк", minAge: 14 },
    police: { name: "Полиция", minAge: 14 },
    court: { name: "Суд", minAge: 16 },
    prison: { name: "Тюрьма", minAge: 16 },
    post: { name: "Почта", minAge: 10 },
    library: { name: "Библиотека", minAge: 6 },
    cinema: { name: "Кинотеатр", minAge: 10 },
    gym: { name: "Спортзал", minAge: 14 },
    pool: { name: "Бассейн", minAge: 10 },
    mosque: { name: "Мечеть", minAge: 0 },
    church: { name: "Церковь", minAge: 0 },
    station: { name: "Вокзал", minAge: 10 },
    metro: { name: "Метро", minAge: 10 },
    airport: { name: "Аэропорт", minAge: 14 },
    office_labor: { name: "Биржа труда", minAge: 14 },
    zags: { name: "ЗАГС", minAge: 16 },
    passport_office: { name: "Паспортный стол", minAge: 14 },
    orphanage: { name: "Детский дом", minAge: 0 },
    hairdresser: { name: "Парикмахерская", minAge: 12 },
    gas_station: { name: "АЗС", minAge: 16 }
  };

  const PRICE_LEVEL = {
    poor: 0.7, average: 1, rich: 1.4
  };
  function priceMul(c) {
    const country = COUNTRIES[c.country];
    // rough: richer currency codes cost more in absolute local numbers already handled by salary
    return PRICE_LEVEL[c.wealth] || 1;
  }
  function moneyLabel(c, amount) {
    const cur = (COUNTRIES[c.country] && COUNTRIES[c.country].currency) || "";
    return Math.round(amount) + (cur ? " " + cur : "");
  }


  let settings = { sound: true, adult: true, cheats: false };
  let state = null;
  let undoStack = [];
  let redoStack = [];
  let returnScreen = "screen-menu";

  function $(id) { return document.getElementById(id); }
  function announce(msg) {
    const el = $("aria-live");
    if (el) el.textContent = msg;
  }
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(function (s) {
      s.hidden = true;
    });
    const el = $(id);
    if (!el) return;
    el.hidden = false;
    const h = el.querySelector("h1");
    if (h) {
      try { h.focus(); } catch (e) {}
    }
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rand(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function cultureOf(nation, countryCode) {
    if (nation && NATION_CULTURE[nation]) return NATION_CULTURE[nation];
    if (nation) {
      const low = String(nation).toLowerCase();
      for (const k of Object.keys(NATION_CULTURE)) {
        if (low.indexOf(k) >= 0) return NATION_CULTURE[k];
      }
    }
    const c = COUNTRIES[countryCode];
    return (c && c.culture) || "slavic";
  }

  function generateName(gender, culture) {
    const bag = NAMES[culture] || NAMES.slavic;
    const first = pick(gender === "female" ? bag.f : bag.m);
    let last = pick(bag.l);
    if ((culture === "slavic" || culture === "caucasian") && gender === "female") {
      if (/ий$/.test(last)) last = last.slice(0, -2) + "ая";
      else if (/(ов|ев|ин)$/.test(last)) last = last + "а";
    }
    return { first: first, last: last };
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) settings = Object.assign(settings, JSON.parse(raw));
    } catch (e) {}
    const s = $("set-sound");
    const a = $("set-adult");
    const c = $("set-cheats");
    if (s) s.checked = !!settings.sound;
    if (a) a.checked = !!settings.adult;
    if (c) c.checked = !!settings.cheats;
  }
  function saveSettings() {
    settings.sound = $("set-sound") ? $("set-sound").checked : true;
    settings.adult = $("set-adult") ? $("set-adult").checked : true;
    settings.cheats = $("set-cheats") ? $("set-cheats").checked : false;
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
    const ch = $("btn-cheats");
    if (ch) ch.hidden = !settings.cheats;
  }

  function autoSave() {
    if (!state || !state.character) return;
    try {
      const payload = JSON.stringify({ state: state, settings: settings, ts: Date.now(), build: BUILD });
      localStorage.setItem(AUTOSAVE_KEY, payload);
      localStorage.setItem(SAVE_PREFIX + "1", payload);
    } catch (e) { console.warn(e); }
  }

  function saveSlot(n) {
    if (!state || !state.character) { announce("Нет активной игры"); return; }
    try {
      const payload = JSON.stringify({ state: state, settings: settings, ts: Date.now(), build: BUILD });
      localStorage.setItem(SAVE_PREFIX + n, payload);
      if (n === 1) localStorage.setItem(AUTOSAVE_KEY, payload);
      announce("Сохранено в слот " + n);
    } catch (e) { announce("Ошибка сохранения"); }
  }

  function loadSlot(n) {
    try {
      const raw = localStorage.getItem(n === 0 ? AUTOSAVE_KEY : SAVE_PREFIX + n) || localStorage.getItem(SAVE_PREFIX + n);
      if (!raw) { announce("Слот пуст"); return false; }
      const data = JSON.parse(raw);
      if (!data.state || !data.state.character) { announce("Файл повреждён"); return false; }
      state = data.state;
      if (data.settings) settings = Object.assign(settings, data.settings);
      loadSettings();
      showScreen("screen-game");
      render();
      announce("Загружено");
      return true;
    } catch (e) {
      announce("Ошибка загрузки");
      return false;
    }
  }

  function hasAnySave() {
    try {
      if (localStorage.getItem(AUTOSAVE_KEY)) return true;
      for (let i = 1; i <= 3; i++) if (localStorage.getItem(SAVE_PREFIX + i)) return true;
    } catch (e) {}
    return false;
  }

  function snapshot() {
    if (!state) return;
    try {
      undoStack.push(JSON.stringify(state));
      if (undoStack.length > 30) undoStack.shift();
      redoStack = [];
    } catch (e) {}
  }

  function fillCountries() {
    const sel = $("c-country");
    if (!sel) return;
    const cur = sel.value;
    sel.innerHTML = "";
    Object.keys(COUNTRIES).sort(function (a, b) {
      return COUNTRIES[a].name.localeCompare(COUNTRIES[b].name, "ru");
    }).forEach(function (code) {
      const o = document.createElement("option");
      o.value = code;
      o.textContent = COUNTRIES[code].name;
      sel.appendChild(o);
    });
    if (cur && COUNTRIES[cur]) sel.value = cur;
    else if (COUNTRIES.ru) sel.value = "ru";
    fillCities();
    fillNations();
  }

  function fillCities() {
    const code = $("c-country").value;
    const sel = $("c-city");
    if (!sel) return;
    sel.innerHTML = "";
    const c = COUNTRIES[code];
    const cities = (c && c.cities) || ["Город"];
    cities.forEach(function (name) {
      const o = document.createElement("option");
      o.value = name;
      o.textContent = name;
      sel.appendChild(o);
    });
  }

  function fillNations() {
    const code = $("c-country").value;
    const sel = $("c-nation");
    if (!sel) return;
    sel.innerHTML = "";
    const c = COUNTRIES[code];
    const list = (c && c.nations) || ["местные"];
    list.forEach(function (n) {
      const o = document.createElement("option");
      o.value = n;
      o.textContent = n;
      sel.appendChild(o);
    });
  }

  function createCharacter(data) {
    const country = COUNTRIES[data.country] || COUNTRIES.ru;
    const cult = cultureOf(data.nation, data.country);
    const family = [];
    if (data.family !== "orphanage") {
      const mom = generateName("female", cult);
      family.push({ id: "mom", role: "мать", gender: "female", firstName: mom.first, lastName: data.last || mom.last, nation: data.nation });
      if (data.family === "two") {
        const dad = generateName("male", cult);
        family.push({ id: "dad", role: "отец", gender: "male", firstName: dad.first, lastName: data.last || dad.last, nation: data.nation });
      }
      const sg = Math.random() < 0.5 ? "female" : "male";
      const sib = generateName(sg, cult);
      family.push({
        id: "sib",
        role: sg === "female" ? "сестра" : "брат",
        gender: sg,
        firstName: sib.first,
        lastName: data.last || sib.last,
        nation: data.nation,
        age: Math.max(1, data.age + rand(-4, 4))
      });
    }
    const money0 = data.wealth === "rich" ? 80000 : data.wealth === "poor" ? 3000 : 15000;
    state = {
      character: {
        firstName: data.first,
        lastName: data.last,
        gender: data.gender,
        age: data.age,
        country: data.country,
        city: data.city,
        nation: data.nation,
        religion: data.religion,
        familyType: data.family,
        wealth: data.wealth,
        appearance: {
          eyes: data.eyes,
          hair: data.hair,
          height: data.height,
          body: data.body,
          beauty: data.beauty
        },
        beauty: data.beauty,
        health: 85,
        energy: 80,
        hunger: 20,
        hygiene: 80,
        mood: 70,
        reputation: 50,
        money: money0,
        location: data.family === "orphanage" ? "home" : "home",
        inventory: data.age >= 14 ? ["кнопочный телефон"] : [],
        wardrobe: ["повседневная одежда", "обувь"],
        relationships: [],
        familyMembers: family,
        job: null,
        education: data.age >= 17 ? "school_done" : data.age >= 6 ? "school" : data.age >= 3 ? "kindergarten" : "none",
        flags: {
          livesWithParents: data.family !== "orphanage",
          married: false,
          cleanRooms: {},
          eventLog: {}
        },
        children: [],
        partnerId: null
      },
      time: { day: 1, month: 9, year: 2024, hour: 8 },
      weather: "ясно",
      log: [],
      seed: Date.now() % 100000
    };
    if (data.age >= 14 && data.gender === "female" && data.family !== "orphanage") {
      state.character.flags.parentsMarriageTopic = true;
      pushLog("Родители уже поглядывают на вас как на взрослую: разговоры о замужестве могут начаться в любой день.");
    }
    pushLog("Вы начинаете в городе " + data.city + " (" + country.name + ").");
  }

  function pushLog(text) {
    if (!state) return;
    state.log.unshift({ t: timeStr(), text: text });
    if (state.log.length > 40) state.log.pop();
  }

  function timeStr() {
    if (!state) return "";
    const t = state.time;
    return t.day + "." + t.month + "." + t.year + " " + String(t.hour).padStart(2, "0") + ":00";
  }

  function season() {
    const m = state.time.month;
    if (m === 12 || m <= 2) return "зима";
    if (m <= 5) return "весна";
    if (m <= 8) return "лето";
    return "осень";
  }

  function timeOfDay() {
    const h = state.time.hour;
    if (h < 5 || h >= 22) return "ночь";
    if (h < 11) return "утро";
    if (h < 17) return "день";
    return "вечер";
  }

  function advance(hours) {
    if (!state) return;
    state.time.hour += hours;
    while (state.time.hour >= 24) {
      state.time.hour -= 24;
      state.time.day += 1;
      monthlyTick();
    }
    while (state.time.day > 30) {
      state.time.day -= 30;
      state.time.month += 1;
      if (state.time.month > 12) {
        state.time.month = 1;
        state.time.year += 1;
        birthday();
      }
    }
    const c = state.character;
    c.hunger = clamp(c.hunger + hours * 3, 0, 100);
    c.energy = clamp(c.energy - hours * 2, 0, 100);
    c.hygiene = clamp(c.hygiene - hours * 1.5, 0, 100);
    if (c.hunger > 85) c.mood = clamp(c.mood - 3, 0, 100);
    if (c.energy < 15) c.mood = clamp(c.mood - 2, 0, 100);
    state.weather = pick(["ясно", "облачно", "дождь", "ветер", "туман"]);
  }

  function monthlyTick() {}

  function birthday() {
    const c = state.character;
    c.age += 1;
    pushLog("День рождения: вам исполнилось " + c.age + ".");
    if (c.gender === "female" && c.age === 14 && c.flags.livesWithParents && !c.flags.married) {
      c.flags.parentsMarriageTopic = true;
      pushLog("В день, когда вам исполнилось 14, родители всерьёз заговорили о замужестве: пора думать о семье, есть знакомые с сыновьями «подходящего возраста».");
      c.mood = clamp(c.mood - 12, 0, 100);
    }
  }

  function whoIsHome() {
    const c = state.character;
    if (!c.flags.livesWithParents || c.familyType === "orphanage") {
      return " Вы дома одни.";
    }
    const h = state.time.hour;
    const present = [];
    const away = [];
    (c.familyMembers || []).forEach(function (m, idx) {
      let home = true;
      const seed = (state.time.day * 13 + h * 7 + idx * 3) % 10;
      if (m.role === "отец") home = h < 7 || h >= 18 || seed < 3;
      else if (m.role === "мать") home = h < 9 || h >= 13 || seed < 6;
      else home = !(h >= 8 && h < 14) || seed < 2;
      if (home) present.push(m.role + " " + m.firstName);
      else away.push(m.role + " " + m.firstName);
    });
    let t = present.length ? (" Сейчас дома: " + present.join(", ") + ".") : " Сейчас из близких дома никого нет.";
    if (away.length) t += " Не дома: " + away.join(", ") + ".";
    return t;
  }

  function describeLocation() {
    const c = state.character;
    const id = c.location;
    const wealth = c.wealth || "average";
    const homeText = {
      poor: {
        home: "Прихожая скромная: тонкий коврик, обувь у стены, крючки с потёртыми куртками. Зеркало небольшое.",
        bedroom: "Узкая кровать, шкаф, стол у окна. Мало лишних вещей.",
        kitchen: "Тесная кухня, шумный холодильник, стол впритык.",
        bathroom: "Совмещённый санузел, кафель с трещинками.",
        living: "Диван с продавленной серединой, телевизор, окно во двор."
      },
      average: {
        home: "Обычная прихожая: коврик у порога, полка для обуви, крючки, зеркало над тумбой.",
        bedroom: "Кровать, шкаф, стол, лампа. Можно закрыть дверь и побыть одному.",
        kitchen: "Кухня с обеденным столом, плитой и холодильником.",
        bathroom: "Ванная с нормальным ремонтом, тёплая вода без сюрпризов.",
        living: "Гостиная: диван, телевизор, шкаф."
      },
      rich: {
        home: "Просторная прихожая: ровный ковёр без продавленной дорожки, шкаф для обуви, чистое зеркало. Не пахнет подъездом.",
        bedroom: "Просторная комната, удобная кровать, шкаф, плотные шторы.",
        kitchen: "Кухня с техникой и нормальной обеденной зоной.",
        bathroom: "Хороший ремонт, сильный напор воды, чистые полотенца.",
        living: "Гостиная с мебелью, где хватает места всем."
      }
    };
    const pack = homeText[wealth] || homeText.average;
    let text = "";
    if (pack[id]) {
      text = pack[id];
      if (c.flags.cleanRooms && c.flags.cleanRooms[id]) text += " После уборки пыли нет.";
      else if (id === "home" || id === "bedroom" || id === "kitchen" || id === "living") text += " На полке заметна пыль.";
      text += whoIsHome();
    } else {
      const L = LOC[id] || { name: id };
      const descs = {
        street: "Улица города " + c.city + ": тротуар, вывески, чужие голоса, транспорт близко или вдалеке.",
        courtyard: "Двор: лавочки, кто-то курит, детские голоса или тишина в зависимости от часа.",
        school: "Школа: коридор, кабинеты, объявления на стенде, запах столовой в обед.",
        kindergarten: "Детский сад: шкафчики, рисунки, шум группы или тихий тихий час.",
        university: "Университет: поток, аудитории, кофе из автомата, объявления о сессии.",
        mall: "Торговый центр: витрины, эскалаторы, фоновая музыка, запах фудкорта.",
        boutique: "Бутик: мало вещей на вешалках, высокие цены, вежливый, но оценивающий взгляд.",
        shop: "Продуктовый: ряды, холодильники, очередь у кассы.",
        clothes_shop: "Одежда: зеркала, примерочные, ценники.",
        electronics: "Техника: витрины смартфонов и ноутбуков, консультант рядом.",
        market: "Рынок: крики продавцов, запах еды и ткани, торговля вживую.",
        cafe: "Кафе: столики, чашки, негромкая музыка, чужие разговоры.",
        restaurant: "Ресторан: сервировка, меню, тише чем в кафе.",
        bar: "Бар: стойка, бокалы, гул голосов. Только для взрослых.",
        club: "Клуб: громко, тесно, свет режет глаза. 18+.",
        park: "Парк: дорожки, деревья, скамейки, кто-то бегает или сидит.",
        beach: "Пляж или набережная: вода, ветер, открытый горизонт.",
        hospital: "Больница: коридоры, указатели отделений, запах антисептика.",
        clinic: "Поликлиника: очередь, талоны, кабинеты врачей.",
        pharmacy: "Аптека: витрина лекарств, рецепты, короткие консультации.",
        bank: "Банк: очередь, стеклянные кабинеты, охрана.",
        police: "Отделение полиции: пропускной режим, жёсткий свет, объявления.",
        court: "Суд: серьёзный вход, рамки, тишина в коридоре.",
        prison: "Зона ограничения свободы: режим, стены, чужие правила.",
        post: "Почта: посылки, очереди, бланки.",
        library: "Библиотека: стеллажи, шёпот, столы для чтения.",
        cinema: "Кинотеатр: афиши, запах попкорна, тёмный зал.",
        gym: "Спортзал: железо, зеркала, тяжёлое дыхание.",
        pool: "Бассейн: хлорка, дорожки, эхо.",
        mosque: "Мечеть: место для молитвы и общины, не «храм» в христианском смысле. Спокойно и по правилам места.",
        church: "Церковь: свечи, тишина, запах ладана, иконы или алтарь.",
        station: "Вокзал: табло, чемоданы, объявления о поездах.",
        metro: "Метро или крупная станция: поток людей, шум составов.",
        airport: "Аэропорт: досмотр, табло рейсов, чемоданы.",
        office_labor: "Биржа труда: объявления, анкеты, ожидание.",
        zags: "ЗАГС: записи актов, торжественные и бытовые визиты.",
        passport_office: "Паспортный стол: талоны, фото, ожидание документов.",
        orphanage: "Детский дом: общие комнаты, режим, воспитатели.",
        hairdresser: "Парикмахерская: зеркала, машинки, запах краски.",
        gas_station: "АЗС: колонки, магазинчик, запах бензина.",
        work: "Место работы: ваш сменный или дневной ритм, коллеги, задачи.",
        parents_room: "Комната родителей: их порядок, их запах, чужое и родное одновременно.",
        sibling_room: "Комната брата или сестры: чужие вещи, своя граница."
      };
      text = descs[id] || ((L.name || id) + ". Вы здесь сейчас.");
    }
    text += " Сейчас " + timeOfDay() + ". Сезон: " + season() + ". Погода: " + state.weather + ".";
    text += " Время: " + String(state.time.hour).padStart(2, "0") + ":00.";
    return text;
  }

  function applyStats(ch) {
    const c = state.character;
    Object.keys(ch).forEach(function (k) {
      if (k === "money") c.money = Math.max(0, (c.money || 0) + ch[k]);
      else if (c[k] != null) c[k] = clamp(c[k] + ch[k], 0, 100);
    });
  }

  function actionsFor() {
    const c = state.character;
    const loc = c.location;
    const age = c.age;
    const list = [];
    if (loc === "bedroom" || loc === "home" || loc === "living") {
      list.push({ id: "sleep", label: "Спать" });
      list.push({ id: "look", label: "Осмотреться" });
    }
    if (loc === "kitchen") {
      list.push({ id: "eat", label: "Поесть" });
      list.push({ id: "wash_dishes", label: "Вымыть посуду" });
    }
    if (loc === "bathroom") {
      list.push({ id: "shower", label: "Принять душ" });
      list.push({ id: "brush", label: "Чистить зубы" });
    }
    if (loc === "bedroom" || loc === "living" || loc === "home") {
      list.push({ id: "clean", label: "Убраться" });
    }
    if (c.flags.livesWithParents && c.familyType !== "orphanage" && (loc === "home" || loc === "living" || loc === "kitchen")) {
      list.push({ id: "talk_parents", label: "Разговор с родителями" });
    }
    if (loc === "school" && age >= 6 && age < 19 && state.time.month >= 9 || (state.time.month <= 5 && loc === "school")) {
      list.push({ id: "lesson", label: "Идти на урок" });
      list.push({ id: "social", label: "Поговорить с кем-то" });
    }
    if (loc === "school" && age >= 6) list.push({ id: "social", label: "Поговорить с кем-то" });
    if (loc === "street" || loc === "park" || loc === "cafe" || loc === "mall") {
      list.push({ id: "social", label: "Поговорить с кем-то" });
    }
    if ((loc === "home" || loc === "living" || loc === "bedroom") && age >= 13) {
      const hasPhone = (c.inventory || []).some(function (x) { return /телефон|iPhone|Samsung/i.test(x); });
      if (hasPhone || age >= 16) list.push({ id: "job_search", label: "Искать подработку по телефону" });
    }
    if (c.job && loc === "work") list.push({ id: "work", label: "Работать смену" });
    if (loc === "shop" || loc === "mall" || loc === "boutique") list.push({ id: "shop", label: "Смотреть товары / купить" });
    if (loc === "pharmacy") list.push({ id: "pharmacy", label: "Купить в аптеке" });
    if (loc === "cafe") list.push({ id: "eat_out", label: "Заказать еду" });
    if (loc === "bar" || loc === "club") {
      list.push({ id: "drink", label: "Выпить" });
      list.push({ id: "social", label: "Познакомиться" });
      if (settings.adult && age >= 18) list.push({ id: "flirt", label: "Флирт / уединиться" });
    }
    if (loc === "park" || loc === "beach" || loc === "courtyard") {
      list.push({ id: "social", label: "Поговорить с кем-то" });
      list.push({ id: "walk", label: "Прогуляться" });
    }
    if (loc === "hospital" || loc === "clinic") {
      list.push({ id: "doctor", label: "На приём / осмотр" });
    }
    if (loc === "passport_office" && age >= 14) {
      list.push({ id: "passport", label: "Оформить / получить паспорт" });
    }
    if (loc === "gym" || loc === "pool") {
      list.push({ id: "train", label: "Тренировка" });
    }
    if (loc === "cinema") {
      list.push({ id: "movie", label: "Смотреть фильм" });
    }
    if (loc === "library") {
      list.push({ id: "read", label: "Читать / заниматься" });
    }
    if (loc === "hairdresser") {
      list.push({ id: "haircut", label: "Подстричься / укладка" });
    }
    if ((loc === "bedroom" || loc === "home") && c.flags.married && c.partnerId && settings.adult && age >= 18) {
      list.push({ id: "intimate", label: "Близость с супругом/супругой" });
    }
    if (loc === "electronics" || loc === "clothes_shop") {
      list.push({ id: "shop", label: "Смотреть товары / купить" });
    }
    list.push({ id: "wait", label: "Подождать час" });
    // unique by id
    const seen = {};
    return list.filter(function (a) {
      if (seen[a.id]) return false;
      seen[a.id] = true;
      return true;
    });
  }

  function goList() {
    const c = state.character;
    const age = c.age;
    const loc = c.location;
    const out = [];
    function add(id, label) {
      const L = LOC[id];
      if (!L) return;
      if (age < (L.minAge || 0)) return;
      if (id === loc) return;
      out.push({ id: id, label: label || L.name });
    }
    if (loc === "bedroom" || loc === "kitchen" || loc === "bathroom" || loc === "living") {
      add("home", "В прихожую");
      if (loc !== "bedroom") add("bedroom", "В свою комнату");
      if (loc !== "kitchen") add("kitchen", "На кухню");
      if (loc !== "bathroom") add("bathroom", "В ванную");
      if (loc !== "living") add("living", "В гостиную");
      add("street", "На улицу");
    } else if (loc === "home") {
      add("bedroom", "В свою комнату");
      add("kitchen", "На кухню");
      add("bathroom", "В ванную");
      add("living", "В гостиную");
      add("street", "На улицу");
    } else if (loc === "street") {
      add("home", "Домой");
      add("courtyard", "Во двор");
      add("park", "В парк");
      add("beach", "К воде / на набережную");
      add("shop", "В продуктовый");
      add("clothes_shop", "В магазин одежды");
      add("electronics", "В магазин техники");
      add("mall", "В торговый центр");
      add("market", "На рынок");
      add("cafe", "В кафе");
      if (age >= 14) add("restaurant", "В ресторан");
      if (age >= 18) add("bar", "В бар");
      if (age >= 18) add("club", "В клуб");
      if (age >= 3 && age < 7) add("kindergarten", "В детский сад");
      if (age >= 6 && age < 19) add("school", "В школу");
      if (age >= 17) add("university", "В университет");
      add("clinic", "В поликлинику");
      add("hospital", "В больницу");
      add("pharmacy", "В аптеку");
      if (age >= 14) add("bank", "В банк");
      add("post", "На почту");
      add("library", "В библиотеку");
      add("cinema", "В кино");
      if (age >= 14) add("gym", "В спортзал");
      add("pool", "В бассейн");
      if (age >= 14) add("office_labor", "На биржу труда");
      if (age >= 14) add("passport_office", "В паспортный стол");
      if (age >= 16) add("zags", "В ЗАГС");
      if (age >= 14) add("police", "В полицию");
      if (c.job) add("work", "На работу");
      add("metro", "К метро");
      add("station", "На вокзал");
      if (age >= 14) add("airport", "В аэропорт");
      add("hairdresser", "В парикмахерскую");
      if (age >= 16) add("gas_station", "На АЗС");
      if (c.familyType === "orphanage") add("orphanage", "В детский дом");
      if (c.religion === "ислам") add("mosque", "В мечеть");
      if (c.religion === "православие" || c.religion === "католицизм" || c.religion === "протестантизм") add("church", "В церковь");
    } else if (loc === "mall") {
      add("street", "На улицу");
      add("shop", "В продуктовый в ТЦ");
      add("clothes_shop", "К одежде");
      add("electronics", "К технике");
      add("boutique", "В бутик");
      add("pharmacy", "В аптеку в ТЦ");
      add("cafe", "В кафе в ТЦ");
      add("cinema", "В кино в ТЦ");
    } else if (loc === "home") {
      add("bedroom", "В свою комнату");
      add("kitchen", "На кухню");
      add("bathroom", "В ванную");
      add("living", "В гостиную");
      if (c.flags.livesWithParents) {
        add("parents_room", "К родителям в комнату");
        add("sibling_room", "К брату/сестре");
      }
      add("street", "На улицу");
      add("courtyard", "Во двор");
    } else {
      add("street", "На улицу");
      if (c.flags.livesWithParents || c.location === "work" || c.flags.married) add("home", "Домой");
    }
    return out;
  }

  function doAction(id) {
    if (!state) return;
    snapshot();
    const c = state.character;
    let hours = 0;
    let msg = "";

    if (id === "sleep") {
      hours = 8;
      c.energy = clamp(c.energy + 55, 0, 100);
      c.hunger = clamp(c.hunger + 15, 0, 100);
      c.hygiene = clamp(c.hygiene - 8, 0, 100);
      msg = "Сон. Утро наступает с тяжёлой или лёгкой головой — как повезёт.";
    } else if (id === "eat") {
      hours = 1;
      if (c.money < 50 && c.flags.livesWithParents) {
        c.hunger = clamp(c.hunger - 35, 0, 100);
        msg = "Еда дома. Сытнее, чем было.";
      } else if (c.money >= 150) {
        c.money -= 150;
        c.hunger = clamp(c.hunger - 40, 0, 100);
        msg = "Перекус / готовка. −150.";
      } else {
        c.hunger = clamp(c.hunger - 20, 0, 100);
        msg = "Едите что осталось. Не богато.";
      }
    } else if (id === "shower") {
      hours = 1;
      c.hygiene = clamp(c.hygiene + 40, 0, 100);
      c.energy = clamp(c.energy - 3, 0, 100);
      msg = "Душ. Тепло, шум воды, чуть легче в голове.";
    } else if (id === "brush") {
      hours = 0;
      c.hygiene = clamp(c.hygiene + 5, 0, 100);
      msg = "Чистите зубы.";
    } else if (id === "clean") {
      hours = 1;
      c.flags.cleanRooms[c.location] = true;
      c.energy = clamp(c.energy - 10, 0, 100);
      c.hygiene = clamp(c.hygiene - 5, 0, 100);
      msg = "Уборка. Пыли на открытых поверхностях больше нет.";
    } else if (id === "wash_dishes") {
      hours = 1;
      c.energy = clamp(c.energy - 6, 0, 100);
      msg = "Посуда вымыта. Вода, губка, порядок на сушилке.";
    } else if (id === "look") {
      hours = 0;
      msg = describeLocation();
    } else if (id === "wait") {
      hours = 1;
      msg = "Час проходит без ярких событий.";
    } else if (id === "lesson") {
      if (state.time.month >= 6 && state.time.month <= 8) {
        msg = "Каникулы — обычных уроков нет.";
      } else {
        hours = 1;
        const key = "L" + state.time.day + "_" + state.time.hour;
        if (c.flags.eventLog[key]) msg = "Этот урок вы уже были. Подождите следующий час.";
        else {
          c.flags.eventLog[key] = true;
          const subj = pick(["математика", "язык", "история", "биология", "литература", "информатика"]);
          applyStats({ energy: -10, mood: rand(-2, 4) });
          msg = "Урок: " + subj + ". " + pick([
            "Опрос у доски — сегодня не вас.",
            "Самостоятельная на часть урока.",
            "Объяснение новой темы, скрип ручек."
          ]);
        }
      }
    } else if (id === "social") {
      hours = 1;
      const cult = cultureOf(c.nation, c.country);
      let minA = Math.max(6, c.age - 2), maxA = c.age + 2;
      if (c.location === "school") maxA = Math.min(18, c.age + 2);
      const g = Math.random() < 0.5 ? "female" : "male";
      const nm = generateName(g, cult);
      const age = rand(minA, maxA);
      const job = c.location === "school"
        ? (g === "female" ? "ученица" : "ученик")
        : pick(["прохожий", "знакомый", "сосед"]);
      const topic = pick(["учёбу", "погоду", "планы на вечер", "общих знакомых"]);
      applyStats({ mood: rand(2, 10), energy: -4 });
      const who = g === "female" ? "девушка" : "парень";
      const pron = g === "female" ? "Она" : "Он";
      msg = "Разговор с " + nm.first + " " + nm.last + " (" + who + ", " + age + ", " + job + "). Тема: " + topic + ". " +
        pick(["Говорите коротко, но по делу.", "Смех, потом пауза.", "Вежливо и чуть отстранённо."]) +
        " " + pron + " запоминается голосом или жестом.";
      c.relationships.push({
        id: "npc_" + Date.now(),
        firstName: nm.first,
        lastName: nm.last,
        gender: g,
        age: age,
        opinion: 50 + rand(-5, 15),
        relation: c.location === "school" ? "одноклассник" : "знакомый",
        memory: ["Разговор о " + topic]
      });
    } else if (id === "talk_parents") {
      hours = 1;
      openParentTalk();
      return;
    } else if (id === "job_search") {
      openJobs();
      return;
    } else if (id === "work") {
      if (!c.job) { msg = "У вас нет работы."; }
      else {
        hours = 4;
        c.money += c.job.salary;
        applyStats({ energy: -25, hunger: 15, mood: rand(-4, 6) });
        msg = "Смена: «" + c.job.title + "». +" + c.job.salary + ".";
      }
    } else if (id === "shop" || id === "pharmacy" || id === "eat_out") {
      openShop(id);
      return;
    } else if (id === "walk") {
      hours = 1;
      applyStats({ energy: -6, mood: rand(0, 8), hunger: 4 });
      msg = "Прогулка без цели. Голова чуть отпускает — или наоборот навязчивые мысли, зависит от дня.";
    } else if (id === "drink") {
      hours = 1;
      if (c.age < 18) { msg = "Вам нельзя."; }
      else {
        const cost = Math.round(400 * priceMul(c));
        if (c.money < cost) msg = "Не хватает на выпивку.";
        else {
          c.money -= cost;
          applyStats({ mood: 10, energy: -8, health: -2 });
          msg = "Выпивка. −" + moneyLabel(c, cost) + ". Настроение легче, контроль — хуже.";
        }
      }
    } else if (id === "flirt") {
      hours = 1;
      adultFlirtScene();
      return;
    } else if (id === "intimate") {
      hours = 1;
      adultIntimateSpouse();
      return;
    } else if (id === "doctor") {
      hours = 2;
      const cost = Math.round(800 * priceMul(c));
      if (c.money >= cost) {
        c.money -= cost;
        applyStats({ health: 15, mood: 4 });
        msg = "Осмотр. −" + moneyLabel(c, cost) + ". Стало чуть спокойнее за тело.";
      } else {
        applyStats({ health: 5 });
        msg = "Приём по минимуму — денег впритык. Врач всё же смотрит.";
      }
    } else if (id === "passport") {
      hours = 2;
      if (c.flags.hasPassport) msg = "Паспорт уже на руках.";
      else if (c.age < 14) msg = "Рано.";
      else {
        const cost = Math.round(500 * priceMul(c));
        if (c.money < cost) msg = "Не хватает на пошлину.";
        else {
          c.money -= cost;
          c.flags.hasPassport = true;
          msg = "Паспорт оформлен. −" + moneyLabel(c, cost) + ". Документ в кармане меняет доступные дороги.";
        }
      }
    } else if (id === "train") {
      hours = 1;
      applyStats({ energy: -15, health: 3, mood: 6, hygiene: -10 });
      msg = "Тренировка. Мышцы горят, в голове пустее.";
    } else if (id === "movie") {
      hours = 2;
      const cost = Math.round(450 * priceMul(c));
      if (c.money < cost) msg = "Билет не по карману.";
      else {
        c.money -= cost;
        applyStats({ mood: 12, energy: -4 });
        msg = "Фильм. −" + moneyLabel(c, cost) + ". Два часа чужой истории.";
      }
    } else if (id === "read") {
      hours = 1;
      applyStats({ energy: -4, mood: 3 });
      msg = "Чтение или конспект. Тишина библиотеки держит лучше телефона.";
    } else if (id === "haircut") {
      hours = 1;
      const cost = Math.round(700 * priceMul(c));
      if (c.money < cost) msg = "Стрижка дороговато сегодня.";
      else {
        c.money -= cost;
        applyStats({ mood: 8, reputation: 1 });
        msg = "Новая стрижка/укладка. −" + moneyLabel(c, cost) + ".";
      }
    } else {
      msg = "Так сделать нельзя.";
    }

    if (hours) advance(hours);
    if (msg) pushLog(msg);
    maybeEvents();
    autoSave();
    render();
    announce(msg.slice(0, 120));
  }

  function openParentTalk() {
    const topics = [
      { id: "day", t: "О дне" },
      { id: "money", t: "О деньгах" },
      { id: "future", t: "Об учёбе и будущем" },
      { id: "permission", t: "Просить разрешения" },
      { id: "marriage", t: "О браке" },
      { id: "conflict", t: "Спор" }
    ];
    let html = "<ul class='menu'>";
    topics.forEach(function (x) {
      html += "<li><button type='button' data-pt='" + x.id + "'>" + x.t + "</button></li>";
    });
    html += "</ul>";
    openModal("Разговор с родителями", html, function () {});
    $("modal-body").querySelectorAll("button[data-pt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-pt");
        closeModal();
        snapshot();
        const c = state.character;
        const names = (c.familyMembers || []).map(function (m) { return m.firstName; }).join(" и ") || "Родители";
        advance(1);
        if (id === "marriage") {
          c.flags.parentsMarriageTopic = true;
          pushLog(names + " оживляются: у них есть мнения и иногда — конкретные кандидаты.");
          if (c.gender === "female" && c.age >= 14 && Math.random() < 0.2 + (c.beauty || 3) * 0.03) {
            forceMarriage();
          }
        } else if (id === "conflict") {
          applyStats({ mood: -10 });
          pushLog("Ссора с " + names + ". Голоса, потом тишина.");
        } else if (id === "permission") {
          if (Math.random() < 0.55) pushLog(names + " отпускают с условием вернуться к сроку.");
          else { applyStats({ mood: -6 }); pushLog(names + " не отпускают."); }
        } else {
          pushLog("Разговор с " + names + " о насущном. Не пустой, но и не фильм.");
          applyStats({ mood: rand(-2, 6) });
        }
        autoSave();
        render();
      });
    });
  }

  
  function adultFlirtScene() {
    const c = state.character;
    if (!settings.adult || c.age < 18) {
      pushLog("Флирт обрывается: вам нет 18 или контент 18+ выключен.");
      autoSave();
      render();
      return;
    }
    snapshot();
    const cult = cultureOf(c.nation, c.country);
    // prefer same culture
    const g = c.gender === "female" ? "male" : "female";
    const nm = generateName(g, cult);
    const age = rand(Math.max(18, c.age - 5), c.age + 10);
    const consent = Math.random() < 0.7;
    advance(1);
    if (!consent) {
      applyStats({ mood: -12, energy: -6 });
      pushLog("Знакомство с " + nm.first + " (" + age + "). Тон срывается в давление. Вы уходите — или сцена обрывается на границе, которую вы ещё держите. Осадок тяжёлый.");
      autoSave();
      render();
      return;
    }
    applyStats({ mood: 10, energy: -12, hygiene: -8 });
    const poses = [
      "сначала у стены в полутёмном коридоре — одежда смята, дыхание сбито",
      "потом горизонтально, без спектакля: кожа, вес тела, ритм",
      "с паузами, когда кто-то из вас смотрит в глаза и не знает, шутить или молчать"
    ];
    pushLog("Вы уединяетесь с " + nm.first + " " + nm.last + ", " + age + ". По согласию. " +
      poses.join("; ") + ". После — тишина, вода, мысли кто как проснулся внутри.");
    c.relationships.push({
      id: "npc_" + Date.now(),
      firstName: nm.first,
      lastName: nm.last,
      gender: g,
      age: age,
      opinion: 60 + rand(0, 20),
      relation: "связь",
      memory: ["Близость"]
    });
    autoSave();
    render();
  }

  function adultIntimateSpouse() {
    const c = state.character;
    if (!settings.adult || c.age < 18 || !c.flags.married) {
      pushLog("Недоступно.");
      autoSave(); render();
      return;
    }
    snapshot();
    advance(1);
    const forced = c.relationships.some(function (r) { return r.id === c.partnerId && /воле семьи/.test(r.relation || ""); });
    if (forced) {
      applyStats({ mood: -18, energy: -15, hygiene: -10, health: -3 });
      pushLog("Близость с супругом, за которого вас выдали. Согласия мало. Тело участвует, голова считает минуты. После — душ, отстранённость, злость или пустота. Это остаётся в настроении на дни.");
    } else {
      applyStats({ mood: 12, energy: -12, hygiene: -8 });
      pushLog("Близость с супругом/супругой по согласию: не поза из каталога, а ваш общий быт — паузы, смех или серьёзность, усталость после.");
    }
    autoSave();
    render();
  }

  function forceMarriage() {
    const c = state.character;
    if (c.flags.married) return;
    const cult = cultureOf(c.nation, c.country);
    const nm = generateName("male", cult);
    const age = Math.max(18, c.age + rand(3, 12));
    const id = "spouse_" + Date.now();
    c.relationships.push({
      id: id,
      firstName: nm.first,
      lastName: nm.last,
      gender: "male",
      age: age,
      relation: "муж (по воле семьи)",
      opinion: 40,
      memory: ["Свадьба"]
    });
    c.partnerId = id;
    c.flags.married = true;
    c.flags.livesWithParents = false;
    advance(8);
    pushLog("Семья устраивает брак без вашего согласия. Свадьба по обычаям " + (c.nation || "вашей стороны") + ". Муж — " + nm.first + " " + nm.last + ", " + age + " лет.");
    if (settings.adult && c.age >= 18) {
      pushLog("Брачная ночь против вашей воли: вас ведут в комнату как должное. Страх сильнее желания. Руки, вес, ритм без вашего выбора. Границы нарушены — это не «сцена ради сцены», а то, что потом сидит в теле. После — тишина, отвернутое лицо, мысль «это теперь каждый день?».");
      applyStats({ mood: -30, health: -8, energy: -20, hygiene: -15 });
    } else {
      pushLog("Ночь после свадьбы тяжёлая: выбор сделали не вы. Включите 18+ в настройках для подробного текста; без него остаётся факт несвободы и спад настроения.");
      applyStats({ mood: -20, energy: -12 });
    }
  }

  function openJobs() {
    const c = state.character;
    const jobs = c.age < 16
      ? [
          { title: "Курьер пешком", salary: 180 },
          { title: "Раздача листовок", salary: 120 },
          { title: "Мойка посуды", salary: 190 },
          { title: "Выгул собак", salary: 150 }
        ]
      : [
          { title: "Продавец", salary: 350 },
          { title: "Кассир", salary: 340 },
          { title: "Курьер", salary: 320 },
          { title: "Официант", salary: 380 },
          { title: "Оператор call-центра", salary: 400 }
        ];
    let html = "<ul class='menu'>";
    jobs.forEach(function (j, i) {
      html += "<li><button type='button' data-j='" + i + "'>" + j.title + " (~" + j.salary + ")</button></li>";
    });
    html += "</ul>";
    openModal("Вакансии", html, function () {});
    $("modal-body").querySelectorAll("button[data-j]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const j = jobs[+btn.getAttribute("data-j")];
        closeModal();
        snapshot();
        advance(1);
        if (Math.random() < 0.75) {
          c.job = j;
          pushLog("Вас берут: «" + j.title + "». Ставка около " + j.salary + " за смену.");
        } else {
          pushLog("По вакансии «" + j.title + "» отказ.");
          applyStats({ mood: -4 });
        }
        autoSave();
        render();
      });
    });
  }

  function openShop(kind) {
    const c = state.character;
    let items;
    if (kind === "pharmacy") {
      items = [
        { n: "Обезболивающее", p: 250, effect: function () { applyStats({ health: 8 }); } },
        { n: "Витамины", p: 400, effect: function () { applyStats({ health: 3 }); } },
        { n: "Тест на беременность", p: 350, effect: function () { pushLog("Тест куплен. Результат — отдельная история, если понадобится."); } }
      ];
    } else if (kind === "eat_out") {
      items = [
        { n: "Кофе и выпечка", p: 350, effect: function () { applyStats({ hunger: -25, mood: 5 }); } },
        { n: "Обед", p: 700, effect: function () { applyStats({ hunger: -45, mood: 6 }); } }
      ];
    } else {
      items = [
        { n: "Продукты на день", p: Math.round(500 * priceMul(c)), effect: function () { applyStats({ hunger: -20 }); } },
        { n: "Смартфон Xiaomi", p: Math.round(12000 * priceMul(c)), effect: function () { c.inventory.push("Смартфон Xiaomi"); } },
        { n: "iPhone 15", p: Math.round(90000 * priceMul(c)), effect: function () { c.inventory.push("iPhone 15"); } },
        { n: "Ноутбук ASUS", p: Math.round(45000 * priceMul(c)), effect: function () { c.inventory.push("Ноутбук ASUS"); } },
        { n: "Наушники", p: Math.round(2000 * priceMul(c)), effect: function () { c.inventory.push("Наушники"); } },
        { n: "Одежда (базовая)", p: Math.round(3000 * priceMul(c)), effect: function () { c.wardrobe.push("новая одежда"); applyStats({ mood: 8 }); } }
      ];
      if (c.location === "boutique") {
        items = [
          { n: "Платье (бренд)", p: 25000, effect: function () { c.wardrobe.push("платье бренд"); applyStats({ mood: 12, reputation: 2 }); } },
          { n: "Костюм", p: 35000, effect: function () { c.wardrobe.push("костюм"); applyStats({ mood: 10, reputation: 2 }); } },
          { n: "Сумка", p: 22000, effect: function () { c.inventory.push("сумка бренд"); applyStats({ mood: 8 }); } }
        ];
      }
    }
    let html = "<ul class='menu'>";
    items.forEach(function (it, i) {
      html += "<li><button type='button' data-i='" + i + "'>" + it.n + " — " + it.p + "</button></li>";
    });
    html += "</ul>";
    openModal("Покупка", html, function () {});
    $("modal-body").querySelectorAll("button[data-i]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const it = items[+btn.getAttribute("data-i")];
        closeModal();
        snapshot();
        if (c.money < it.p) { announce("Не хватает денег"); return; }
        c.money -= it.p;
        it.effect();
        advance(1);
        pushLog("Куплено: " + it.n + ". −" + it.p + ".");
        autoSave();
        render();
      });
    });
  }

  function maybeEvents() {
    const c = state.character;
    if (c.gender === "female" && c.age >= 14 && c.age <= 22 && c.flags.livesWithParents && !c.flags.married && Math.random() < 0.1) {
      const key = "mar" + state.time.day + "_" + state.time.month;
      if (!c.flags.eventLog[key]) {
        c.flags.eventLog[key] = true;
        const names = (c.familyMembers || []).map(function (m) { return m.firstName; }).join(" и ") || "Родители";
        pushLog(names + " сами поднимают тему брака: " + pick([
          "«Пора думать о семье, ты уже не маленькая».",
          "Сравнивают вас с родственницей, которую уже выдали замуж.",
          "Называют имя сына знакомых — «хорошая семья, с работой».",
          "Мать мягче, отец твёрже: решение как будто уже созрело."
        ]));
        applyStats({ mood: -8 });
        const chance = 0.08 + (c.beauty || 3) * 0.025 + (c.age >= 16 ? 0.05 : 0);
        if (Math.random() < chance) forceMarriage();
      }
    }
    // random city events
    if (Math.random() < 0.06) {
      const key = "rnd" + state.time.day + "_" + state.time.hour;
      if (!c.flags.eventLog[key]) {
        c.flags.eventLog[key] = true;
        const ev = pick([
          { t: "На улице шум: авария на перекрёстке. Вы обходите толпу.", s: { mood: -3 } },
          { t: "Кто-то вернул вам выпавший проездной/карту — мелочь, но приятно.", s: { mood: 5 } },
          { t: "Случайный ливень. Одежда мокрая, настроение тоже.", s: { mood: -4, hygiene: -5 } },
          { t: "Короткий конфликт в очереди. Без драки, но с осаком.", s: { mood: -5, reputation: -1 } },
          { t: "Звонок от родственников: новости, расспросы, усталость после.", s: { energy: -3 } }
        ]);
        pushLog(ev.t);
        applyStats(ev.s);
      }
    }
    if (c.health <= 0) {
      pushLog("Силы кончились.");
    }
  }

  function goTo(id) {
    snapshot();
    state.character.location = id;
    advance(1);
    pushLog("Вы пришли: " + ((LOC[id] && LOC[id].name) || id) + ".");
    autoSave();
    render();
    announce((LOC[id] && LOC[id].name) || id);
  }

  function updatePanel() {
    const c = state && state.character;
    if (!c) return;
    $("st-name").textContent = (c.firstName || "") + " " + (c.lastName || "");
    $("st-age").textContent = String(c.age);
    $("st-place").textContent = (LOC[c.location] && LOC[c.location].name) || c.location;
    $("st-health").textContent = String(Math.round(c.health));
    $("st-energy").textContent = String(Math.round(c.energy));
    $("st-hunger").textContent = String(Math.round(c.hunger));
    $("st-hygiene").textContent = String(Math.round(c.hygiene));
    $("st-mood").textContent = String(Math.round(c.mood));
    $("st-rep").textContent = String(Math.round(c.reputation));
    const cur = (COUNTRIES[c.country] && COUNTRIES[c.country].currency) || "";
    $("st-money").textContent = Math.round(c.money) + (cur ? " " + cur : "");
    $("panel-datetime").textContent = timeStr() + " · " + timeOfDay() + " · " + state.weather;
    $("btn-cheats").hidden = !settings.cheats;
  }

  function render() {
    if (!state || !state.character) return;
    const c = state.character;
    if (c.health <= 0) {
      showScreen("screen-death");
      $("death-bio").textContent = c.firstName + " " + c.lastName + ", " + c.age + " лет. Жизнь закончилась.";
      return;
    }
    $("loc-h").textContent = (LOC[c.location] && LOC[c.location].name) || c.location;
    $("loc-desc").textContent = describeLocation();
    const al = $("actions-list");
    al.innerHTML = "";
    actionsFor().forEach(function (a) {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = a.label;
      b.addEventListener("click", function () { doAction(a.id); });
      li.appendChild(b);
      al.appendChild(li);
    });
    const gl = $("go-list");
    gl.innerHTML = "";
    goList().forEach(function (g) {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = g.label;
      b.addEventListener("click", function () { goTo(g.id); });
      li.appendChild(b);
      gl.appendChild(li);
    });
    const ll = $("log-list");
    ll.innerHTML = "";
    (state.log || []).slice(0, 8).forEach(function (e) {
      const li = document.createElement("li");
      li.textContent = e.t + " — " + e.text;
      ll.appendChild(li);
    });
    updatePanel();
    try { $("loc-h").focus(); } catch (e) {}
  }

  function openModal(title, bodyHtml, onClose) {
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = bodyHtml;
    $("modal-actions").innerHTML = "";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Закрыть";
    closeBtn.addEventListener("click", function () {
      closeModal();
      if (onClose) onClose();
    });
    $("modal-actions").appendChild(closeBtn);
    $("modal").hidden = false;
    try { $("modal-title").focus(); } catch (e) {}
  }
  function closeModal() { $("modal").hidden = true; }

  function openCheats() {
    if (!settings.cheats || !state) return;
    const html = "<ul class='menu'>" +
      "<li><button type='button' data-c='money'>+50000</button></li>" +
      "<li><button type='button' data-c='heal'>Здоровье и энергия</button></li>" +
      "<li><button type='button' data-c='age'>+1 год</button></li>" +
      "<li><button type='button' data-c='tech'>Вся техника</button></li>" +
      "</ul>";
    openModal("Читы", html, function () {});
    $("modal-body").querySelectorAll("button[data-c]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const t = btn.getAttribute("data-c");
        const c = state.character;
        if (t === "money") c.money += 50000;
        if (t === "heal") { c.health = 100; c.energy = 100; }
        if (t === "age") { c.age += 1; if (c.gender === "female" && c.age === 14) { c.flags.parentsMarriageTopic = true; pushLog("14 лет — родители о браке."); } }
        if (t === "tech") {
          ["iPhone 15 Pro", "MacBook Air", "Samsung Galaxy S24", "Наушники"].forEach(function (x) {
            if (c.inventory.indexOf(x) < 0) c.inventory.push(x);
          });
        }
        closeModal();
        autoSave();
        render();
      });
    });
  }

  function openSavesScreen() {
    const ul = $("saves-list");
    ul.innerHTML = "";
    for (let i = 1; i <= 3; i++) {
      let label = "Слот " + i;
      try {
        if (localStorage.getItem(SAVE_PREFIX + i)) label += " (занят)";
        else label += " (пуст)";
      } catch (e) {}
      if (i === 1) label += " — авто";
      const li1 = document.createElement("li");
      const b1 = document.createElement("button");
      b1.type = "button";
      b1.textContent = "Сохранить: " + label;
      b1.addEventListener("click", function () { saveSlot(i); openSavesScreen(); });
      li1.appendChild(b1);
      ul.appendChild(li1);
      const li2 = document.createElement("li");
      const b2 = document.createElement("button");
      b2.type = "button";
      b2.textContent = "Загрузить: " + label;
      b2.addEventListener("click", function () { loadSlot(i); });
      li2.appendChild(b2);
      ul.appendChild(li2);
    }
    showScreen("screen-saves");
  }

  function bind() {
    $("btn-toggle-panel").addEventListener("click", function () {
      const body = $("ui-panel-body");
      const open = body.hidden;
      body.hidden = !open;
      $("btn-toggle-panel").setAttribute("aria-expanded", open ? "true" : "false");
      if (open) updatePanel();
    });

    $("btn-age-yes").addEventListener("click", function () {
      try { localStorage.setItem(AGE_KEY, "1"); } catch (e) {}
      showScreen("screen-menu");
      $("btn-continue").hidden = !hasAnySave();
    });
    $("btn-age-no").addEventListener("click", function () {
      alert("Игра только для лиц 18+.");
    });

    $("btn-new").addEventListener("click", function () {
      fillCountries();
      showScreen("screen-create");
    });
    $("btn-continue").addEventListener("click", function () {
      if (!loadSlot(0)) loadSlot(1);
    });
    $("btn-create-back").addEventListener("click", function () { showScreen("screen-menu"); });
    $("c-country").addEventListener("change", function () { fillCities(); fillNations(); });

    $("form-create").addEventListener("submit", function (e) {
      e.preventDefault();
      const data = {
        first: $("c-first").value.trim(),
        last: $("c-last").value.trim(),
        gender: $("c-gender").value,
        age: parseInt($("c-age").value, 10) || 14,
        country: $("c-country").value,
        city: $("c-city").value,
        nation: $("c-nation").value,
        religion: $("c-religion").value,
        family: $("c-family").value,
        wealth: $("c-wealth").value,
        eyes: $("c-eyes").value,
        hair: $("c-hair").value,
        height: $("c-height").value,
        body: $("c-body").value,
        beauty: parseInt($("c-beauty").value, 10) || 3
      };
      if (!data.first || !data.last) { announce("Укажите имя и фамилию"); return; }
      if (!$("c-city").value) { announce("Выберите город"); return; }
      createCharacter(data);
      autoSave();
      showScreen("screen-game");
      render();
      announce("Жизнь началась");
    });

    $("btn-settings").addEventListener("click", function () {
      returnScreen = state ? "screen-game" : "screen-menu";
      loadSettings();
      showScreen("screen-settings");
    });
    $("btn-menu-settings").addEventListener("click", function () {
      returnScreen = "screen-menu";
      loadSettings();
      showScreen("screen-settings");
    });
    $("btn-settings-back").addEventListener("click", function () {
      saveSettings();
      showScreen(returnScreen);
      if (returnScreen === "screen-game") render();
    });
    $("btn-saves").addEventListener("click", function () {
      returnScreen = state ? "screen-game" : "screen-menu";
      openSavesScreen();
    });
    $("btn-menu-saves").addEventListener("click", function () {
      returnScreen = "screen-menu";
      openSavesScreen();
    });
    $("btn-saves-back").addEventListener("click", function () {
      showScreen(returnScreen);
      if (returnScreen === "screen-game") render();
    });
    $("btn-about").addEventListener("click", function () { showScreen("screen-about"); });
    $("btn-about-back").addEventListener("click", function () { showScreen("screen-menu"); });
    $("btn-cheats").addEventListener("click", openCheats);
    $("btn-restart").addEventListener("click", function () {
      if (confirm("Начать заново? Несохранённый прогресс в памяти сессии будет сброшен (слоты на диске останутся).")) {
        state = null;
        showScreen("screen-menu");
        $("btn-continue").hidden = !hasAnySave();
      }
    });
    $("btn-undo").addEventListener("click", function () {
      if (!undoStack.length) { announce("Нечего отменять"); return; }
      redoStack.push(JSON.stringify(state));
      state = JSON.parse(undoStack.pop());
      render();
    });
    $("btn-redo").addEventListener("click", function () {
      if (!redoStack.length) return;
      undoStack.push(JSON.stringify(state));
      state = JSON.parse(redoStack.pop());
      render();
    });
    $("btn-new-after-death").addEventListener("click", function () {
      state = null;
      showScreen("screen-menu");
    });

    window.addEventListener("beforeunload", function () { autoSave(); });
  }

  function boot() {
    loadSettings();
    bind();
    fillCountries();
    let ageOk = false;
    try { ageOk = localStorage.getItem(AGE_KEY) === "1"; } catch (e) {}
    if (ageOk) {
      showScreen("screen-menu");
      $("btn-continue").hidden = !hasAnySave();
    } else {
      showScreen("screen-age");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
