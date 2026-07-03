export interface Carpet {
  id: string;
  name: string;
  nameRu: string;
  category: 'traditional' | 'modern' | 'ethnic' | 'contemporary';
  categoryRu: string;
  origin: string;
  originRu: string;
  materials: string[];
  materialsRu: string[];
  colors: string[];
  colorsRu: string[];
  pricePerSqm: number;
  rating: number;
  reviewsCount: number;
  description: string;
  descriptionRu: string;
  knotDensity?: string; // e.g. "600,000 узлов/м²"
  pileHeight: string; // e.g. "8 мм (Низкий)", "20 мм (Высокий/Шэгги)"
  accentColor: string; // Tailwind color for visual representation (e.g. "from-blue-900 to-amber-700")
  patternStyle: 'medallion' | 'geometric' | 'floral' | 'abstract' | 'textured';
  isPopular?: boolean;
}

export const CARPETS: Carpet[] = [
  {
    id: "isfahan-heritage",
    name: "Isfahan Heritage",
    nameRu: "Исфахан Наследие",
    category: "traditional",
    categoryRu: "Классические",
    origin: "Iran",
    originRu: "Иран",
    materials: ["Premium Wool", "Natural Silk"],
    materialsRu: ["Высококачественная шерсть", "Натуральный шёлк"],
    colors: ["Royal Blue", "Crimson Red", "Ivory"],
    colorsRu: ["Королевский синий", "Глубокий красный", "Слоновая кость"],
    pricePerSqm: 28000, // KZT or Rubles or relative units. Let's make it Rubles (₽) or custom luxury credits. Let's write ₽/м²
    rating: 4.9,
    reviewsCount: 38,
    patternStyle: "medallion",
    knotDensity: "750,000 узлов/м²",
    pileHeight: "6 мм (Ультратонкий)",
    accentColor: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 40%, #991b1b 100%)",
    description: "An authentic masterpiece of Persian craftsmanship, carrying centuries-old medallion patterns. Woven from luxury wool on a pure silk base, it shimmers elegantly in daylight.",
    descriptionRu: "Подлинный шедевр персидского ткачества с многовековым медальонным узором. Тончайшая ручная работа на шелковой основе с благородным блеском, который меняется в зависимости от угла освещения.",
    isPopular: true
  },
  {
    id: "nordic-mirage",
    name: "Nordic Mirage",
    nameRu: "Скандинавский Мираж",
    category: "modern",
    categoryRu: "Современные",
    origin: "Denmark",
    originRu: "Дания",
    materials: ["New Zealand Wool", "Organic Cotton"],
    materialsRu: ["Новозеландская шерсть", "Органический хлопок"],
    colors: ["Sage Green", "Warm Beige", "Cream"],
    colorsRu: ["Шалфейный зеленый", "Теплый бежевый", "Кремовый"],
    pricePerSqm: 14500,
    rating: 4.8,
    reviewsCount: 52,
    patternStyle: "textured",
    knotDensity: "120,000 узлов/м² (Ручной тафтинг)",
    pileHeight: "18 мм (Высокий/Мягкий)",
    accentColor: "linear-gradient(135deg, #d1fae5 0%, #fef3c7 50%, #e2e8f0 100%)",
    description: "An incredibly plush, thick, and cozy carpet inspired by Danish hygge. It features a modern 3D high-low textured abstract design that adds physical warmth and visual depth.",
    descriptionRu: "Невероятно мягкий, плотный ковер, вдохновленный датской философией хюгге. Обладает объемной 3D-текстурой разной высоты ворса, создавая максимальное тепло и рельефный узор.",
    isPopular: true
  },
  {
    id: "kashan-blossom",
    name: "Kashan Rose Blossom",
    nameRu: "Кашан Розовый Сад",
    category: "traditional",
    categoryRu: "Классические",
    origin: "Iran",
    originRu: "Иран",
    materials: ["Organic Wool"],
    materialsRu: ["Органическая горная шерсть"],
    colors: ["Dusty Rose", "Sage Green", "Sand Ivory"],
    colorsRu: ["Пыльная роза", "Шалфейный зеленый", "Песочный"],
    pricePerSqm: 19800,
    rating: 4.7,
    reviewsCount: 24,
    patternStyle: "floral",
    knotDensity: "450,000 узлов/м²",
    pileHeight: "9 мм (Средний)",
    accentColor: "linear-gradient(135deg, #fbcfe8 0%, #fef3c7 60%, #ccfbf1 100%)",
    description: "Elegant floral arabesque motifs rendered in muted, antique pastel shades. Perfect for bringing classical nobility into contemporary bedrooms or light neoclassical living rooms.",
    descriptionRu: "Изящные цветочные арабески в благородных состаренных пастельных тонах. Идеально подходит для классических спален, добавляя ощущение винтажного уюта и легкости.",
  },
  {
    id: "altai-nomadic",
    name: "Altai Nomadic",
    nameRu: "Алтайский Кочевник",
    category: "ethnic",
    categoryRu: "Этнические",
    origin: "Altai Mountains",
    originRu: "Алтай",
    materials: ["Pure Mountain Sheep Wool"],
    materialsRu: ["100% шерсть алтайских овец"],
    colors: ["Terracotta", "Ochre Gold", "Charcoal Gray"],
    colorsRu: ["Терракотовый", "Золотистая охра", "Угольно-серый"],
    pricePerSqm: 11200,
    rating: 4.9,
    reviewsCount: 19,
    patternStyle: "geometric",
    knotDensity: "90,000 узлов/м² (Плотное плетение)",
    pileHeight: "12 мм (Умеренно-высокий)",
    accentColor: "linear-gradient(135deg, #c2410c 0%, #ca8a04 50%, #374151 100%)",
    description: "Hand-woven rug displaying protective archaic runic and solar patterns of the Altai nomads. Extremely resilient, durable, and possesses natural oil protection from premium local wool.",
    descriptionRu: "Самобытный ковер ручной работы с обережными руническими и солярными орнаментами кочевников Алтая. Сверхпрочный, износостойкий, сохраняющий природные оздоравливающие свойства шерсти.",
  },
  {
    id: "venezia-terrazzo",
    name: "Venezia Terrazzo",
    nameRu: "Венеция Терраццо",
    category: "contemporary",
    categoryRu: "Арт-модерн",
    origin: "Italy / India",
    originRu: "Италия / Индия",
    materials: ["New Zealand Wool", "Premium Viscose"],
    materialsRu: ["Новозеландская шерсть", "Шелковистая вискоза"],
    colors: ["Lavender", "Terracotta", "Golden Sand", "Pale Teal"],
    colorsRu: ["Лавандовый", "Терракотовый", "Золотой песок", "Бирюзовый"],
    pricePerSqm: 16800,
    rating: 4.6,
    reviewsCount: 31,
    patternStyle: "abstract",
    knotDensity: "Hand-Tufted (Ручной тафтинг)",
    pileHeight: "10 мм (Средний)",
    accentColor: "linear-gradient(135deg, #e0f2fe 0%, #fbcfe8 40%, #ffedd5 80%)",
    description: "A bright play of Mediterranean colors styled as classical terrazzo stone tiling. Abstract soft shapes are custom-carved to create a luxurious layered aesthetic.",
    descriptionRu: "Яркая игра средиземноморских оттенков в виде художественной мозаики Терраццо. Границы абстрактных фигур выстрижены вручную, создавая стильный рельеф и игру теней.",
    isPopular: true
  },
  {
    id: "sahara-breeze",
    name: "Sahara Breeze",
    nameRu: "Дыхание Сахары",
    category: "modern",
    categoryRu: "Современные",
    origin: "Morocco",
    originRu: "Марокко",
    materials: ["Organic Jute", "Natural Silk threads"],
    materialsRu: ["Органический джут", "Нити натурального шёлка"],
    colors: ["Desert Sand", "Wheat Beige", "Ivory White"],
    colorsRu: ["Пустынный песок", "Пшеничный", "Слоновая кость"],
    pricePerSqm: 9500,
    rating: 4.5,
    reviewsCount: 42,
    patternStyle: "textured",
    knotDensity: "Flat Weave (Безворсовый циновка)",
    pileHeight: "0 мм (Безворсовый)",
    accentColor: "linear-gradient(135deg, #fef3c7 0%, #f59e0b 50%, #fafaf9 100%)",
    description: "Eco-friendly natural flat-weave. Durable organic jute forms a strong texturized background, while pure silk threads are interwoven to create an elegant, shimmering horizontal wave.",
    descriptionRu: "Экологичный безворсовый ковер-циновка. Сверхпрочный каркас из дикого джута переплетен с тонкими шелковыми нитями, которые вспыхивают благородными бликами под лучами солнца.",
  },
  {
    id: "tokyo-neon",
    name: "Tokyo Cyber Neon",
    nameRu: "Токио Кибер-Неон",
    category: "contemporary",
    categoryRu: "Арт-модерн",
    origin: "Japan / India",
    originRu: "Япония / Индия",
    materials: ["High-Gloss Art Viscose", "Fine Cotton backing"],
    materialsRu: ["Высокоглянцевая арт-вискоза", "Хлопковая основа"],
    colors: ["Deep Indigo Blue", "Neon Magenta", "Cyber Gold"],
    colorsRu: ["Глубокий индиго", "Неоновый розовый", "Кибер-золото"],
    pricePerSqm: 21000,
    rating: 4.8,
    reviewsCount: 15,
    patternStyle: "abstract",
    knotDensity: "500,000 узлов/м²",
    pileHeight: "5 мм (Низкий/Плотный)",
    accentColor: "linear-gradient(135deg, #1e1b4b 0%, #4c1d95 50%, #db2777 100%)",
    description: "A spectacular canvas representing modern urban architecture under heavy rain. It shimmers under ambient lighting with saturated blues, violets, and cybernetic pink details.",
    descriptionRu: "Впечатляющее абстрактное полотно, передающее атмосферу дождливого неонового Токио. Вискозный ворс высокой плотности переливается глубокими тонами индиго, фиолетового и фуксии.",
  },
  {
    id: "komorebi-shimmer",
    name: "Komorebi Shimmer",
    nameRu: "Мерцание Коморэби",
    category: "modern",
    categoryRu: "Современные",
    origin: "Nepal",
    originRu: "Непал",
    materials: ["100% Bamboo Silk"],
    materialsRu: ["100% бамбуковый шёлк высшего сорта"],
    colors: ["Platinum", "Champagne Gold", "Soft Moss Olive"],
    colorsRu: ["Платиновый серый", "Золотистое шампанское", "Мягкий оливковый"],
    pricePerSqm: 32000,
    rating: 5.0,
    reviewsCount: 12,
    patternStyle: "abstract",
    knotDensity: "800,000 узлов/м² (Ультраплотный)",
    pileHeight: "7 мм (Элитный шелковый ворс)",
    accentColor: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 40%, #fef08a 100%)",
    description: "Named after the Japanese word for sunlight filtering through tree leaves. Hand-knotted from premium bamboo silk, this rug is incredibly soft, hypoallergenic, and plays with warm and cold highlights.",
    descriptionRu: "Назван в честь японского понятия «солнечный свет, пробивающийся сквозь листву деревьев». Бамбуковый шелк создает непередаваемый тактильный восторг и удивительную игру света.",
    isPopular: true
  }
];

export interface RoomTemplate {
  id: string;
  name: string;
  nameRu: string;
  imagePlaceholder: string; // Tailwind colors or simple styling
  floorColor: string; // Background color representing floor
  perspectiveClass: string; // CSS transform classes to represent isometric/perspective carpet overlay
}

export const ROOM_TEMPLATES: RoomTemplate[] = [
  {
    id: "modern-living",
    name: "Minimalist Living Room",
    nameRu: "Современная гостиная",
    imagePlaceholder: "bg-slate-100 border-slate-200",
    floorColor: "#d97706", // amber-600 warm oak
    perspectiveClass: "perspective-living"
  },
  {
    id: "scandi-lounge",
    name: "Scandinavian Fireplace Lounge",
    nameRu: "Скандинавский лаунж",
    imagePlaceholder: "bg-stone-100 border-stone-200",
    floorColor: "#f5e0c3", // light wood ash
    perspectiveClass: "perspective-lounge"
  },
  {
    id: "neoclassic-bedroom",
    name: "Elegant Neoclassical Bedroom",
    nameRu: "Неоклассическая спальня",
    imagePlaceholder: "bg-zinc-50 border-zinc-200",
    floorColor: "#a16207", // dark brown walnut
    perspectiveClass: "perspective-bedroom"
  },
  {
    id: "contemporary-office",
    name: "Modern Design Studio",
    nameRu: "Дизайнерский кабинет",
    imagePlaceholder: "bg-neutral-100 border-neutral-200",
    floorColor: "#475569", // slate gray concrete / tiling
    perspectiveClass: "perspective-office"
  }
];
