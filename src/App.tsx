import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Search, 
  SlidersHorizontal, 
  RotateCcw, 
  Eye, 
  Wand2, 
  MessageSquare, 
  ShoppingBag, 
  Star, 
  Heart, 
  Maximize2, 
  X, 
  Check, 
  ChevronRight, 
  Send, 
  CornerDownRight, 
  Info,
  HelpCircle,
  Download,
  Share2,
  Sliders,
  Scaling,
  RefreshCw,
  MapPin,
  Flame,
  CheckCircle,
  User,
  Activity
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CARPETS, ROOM_TEMPLATES, Carpet, RoomTemplate } from "./data/carpets.ts";
import Hero from "./components/Hero.tsx";

export default function App() {
  // Navigation & Page State
  const [activeTab, setActiveTab] = useState<"catalog" | "visualizer" | "configurator" | "advisor">("catalog");
  const [selectedCarpet, setSelectedCarpet] = useState<Carpet | null>(null);
  
  // Catalog Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedOrigin, setSelectedOrigin] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(35000);
  const [sortBy, setSortBy] = useState<"popular" | "price-asc" | "price-desc" | "rating">("popular");
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Room Visualizer State
  const [visualizerRoom, setVisualizerRoom] = useState<RoomTemplate>(ROOM_TEMPLATES[0]);
  const [visualizerCarpet, setVisualizerCarpet] = useState<Carpet>(CARPETS[0]);
  const [carpetScale, setCarpetScale] = useState<number>(1); // multiplier
  const [carpetRotation, setCarpetRotation] = useState<number>(0); // extra degrees
  const [carpetShadow, setCarpetShadow] = useState<string>("shadow-2xl");

  // Configurator Custom Carpet State
  const [customSize, setCustomSize] = useState<string>("2.0 x 3.0 м");
  const [customShape, setCustomShape] = useState<"rectangular" | "oval" | "round">("rectangular");
  const [customPattern, setCustomPattern] = useState<"medallion" | "abstract" | "geometric" | "waves">("medallion");
  const [customBaseColor, setCustomBaseColor] = useState<string>("#1e293b"); // default Slate 800
  const [customAccentColor, setCustomAccentColor] = useState<string>("#f59e0b"); // default Amber 500
  const [customMaterial, setCustomMaterial] = useState<"silk-wool" | "pure-wool" | "bamboo-silk">("silk-wool");
  const [customFringes, setCustomFringes] = useState<boolean>(true);
  const [customDensity, setCustomDensity] = useState<number>(450000); // knots/sqm
  const [configPreorderDone, setConfigPreorderDone] = useState<boolean>(false);
  const [configLoading, setConfigLoading] = useState<boolean>(false);

  // AI Advisor Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    {
      role: "assistant",
      text: "Приветствую вас в салоне «Knot & Loom»! Меня зовут **Люми**, и я ваш личный ИИ-стилист. Помогу подобрать идеальный ковер под ваш интерьер, сориентирую по размерам, материалам или узорам. Какой стиль ковра или комнаты вас интересует?"
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Preorder modal state for standard catalog carpets
  const [preorderCarpet, setPreorderCarpet] = useState<Carpet | null>(null);
  const [preorderSize, setPreorderSize] = useState<string>("1.6 x 2.3 м");
  const [preorderName, setPreorderName] = useState("");
  const [preorderPhone, setPreorderPhone] = useState("");
  const [preorderSubmitted, setPreorderSubmitted] = useState(false);

  // Scroll to section helper
  const navigateToSection = (tab: "catalog" | "visualizer" | "configurator" | "advisor") => {
    setActiveTab(tab);
    setTimeout(() => {
      const el = document.getElementById(`${tab}-section`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  // Scroll to bottom of chat
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, chatLoading]);

  // Handle standard carpet toggle favorite
  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  // Filter and sort carpets
  const filteredCarpets = CARPETS.filter(carpet => {
    const matchesSearch = 
      carpet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      carpet.nameRu.toLowerCase().includes(searchQuery.toLowerCase()) ||
      carpet.originRu.toLowerCase().includes(searchQuery.toLowerCase()) ||
      carpet.materialsRu.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "all" || carpet.category === selectedCategory;
    const matchesOrigin = selectedOrigin === "all" || carpet.originRu === selectedOrigin;
    const matchesPrice = carpet.pricePerSqm <= maxPrice;

    return matchesSearch && matchesCategory && matchesOrigin && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === "popular") {
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    }
    if (sortBy === "price-asc") {
      return a.pricePerSqm - b.pricePerSqm;
    }
    if (sortBy === "price-desc") {
      return b.pricePerSqm - a.pricePerSqm;
    }
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    return 0;
  });

  const uniqueOrigins = Array.from(new Set(CARPETS.map(c => c.originRu)));

  // Calculate customized carpet price based on selected options
  const calculateCustomPrice = () => {
    let baseSqmPrice = 12000;
    if (customMaterial === "bamboo-silk") baseSqmPrice = 30000;
    if (customMaterial === "silk-wool") baseSqmPrice = 22000;
    if (customMaterial === "pure-wool") baseSqmPrice = 14000;

    // Density impact
    const densityRatio = customDensity / 450000;
    let sqmPrice = baseSqmPrice * (0.7 + densityRatio * 0.3);

    // Size impact
    let area = 6; // default 2.0 x 3.0 = 6 sqm
    if (customSize === "1.6 x 2.3 м") area = 3.68;
    if (customSize === "2.0 x 3.0 м") area = 6.0;
    if (customSize === "3.0 x 4.0 м") area = 12.0;

    // Shape premium
    let shapeMultiplier = 1.0;
    if (customShape === "oval") shapeMultiplier = 1.15;
    if (customShape === "round") shapeMultiplier = 1.2;

    return Math.round(sqmPrice * area * shapeMultiplier);
  };

  // Submit preorder for custom carpet
  const handleCustomPreorder = (e: React.FormEvent) => {
    e.preventDefault();
    setConfigLoading(true);
    setTimeout(() => {
      setConfigLoading(false);
      setConfigPreorderDone(true);
    }, 1200);
  };

  // Send message to AI Advisor
  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || chatInput;
    if (!text.trim() || chatLoading) return;

    const updatedMessages = [...chatMessages, { role: "user" as const, text: text }];
    setChatMessages(updatedMessages);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) {
        throw new Error("API error");
      }

      const data = await response.json();
      setChatMessages(prev => [...prev, { role: "assistant", text: data.text }]);
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: "Прошу прощения, возникли небольшие неполадки на моей ткацкой фабрике ИИ. Пожалуйста, убедитесь, что GEMINI_API_KEY настроен в панели Secrets вашего приложения, или попробуйте задать вопрос еще раз через несколько секунд!"
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handlePreorderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreorderSubmitted(true);
  };

  // Close standard preorder modal
  const closePreorderModal = () => {
    setPreorderCarpet(null);
    setPreorderSubmitted(false);
    setPreorderName("");
    setPreorderPhone("");
  };

  // Quick suggestions for user chat
  const chatSuggestions = [
    "Какой ковер посоветуешь для гостиной?",
    "Что за бренд Knot & Loom?",
    "Какие материалы самые долговечные?",
    "Подскажи ковер в стиле классики"
  ];

  return (
    <div className="min-h-screen luxury-carpet-pattern font-sans text-slate-900 selection:bg-amber-100 selection:text-amber-900">
      
      {/* LUXURY STATUS / ANNOUNCEMENT BAR */}
      <div className="bg-slate-950 text-amber-200 text-xs py-2 px-4 border-b border-amber-950/40 text-center tracking-widest font-mono flex items-center justify-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        <span>ЭКСКЛЮЗИВНЫЕ КОВРЫ РУЧНОЙ РАБОТЫ — ДОСТАВКА И ПРИМЕРКА БЕСПЛАТНО</span>
      </div>

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              onClick={() => navigateToSection('catalog')} 
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center text-amber-400 font-serif font-bold text-xl shadow-md group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                K
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                  KNOT & LOOM
                </span>
                <span className="block text-[9px] tracking-widest font-mono text-slate-500 uppercase -mt-0.5">
                  Artisanal Rug Boutique
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <button
                onClick={() => navigateToSection("catalog")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === "catalog" 
                    ? "text-amber-600 bg-amber-50/50 font-semibold" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Коллекция
              </button>
              <button
                onClick={() => navigateToSection("visualizer")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === "visualizer" 
                    ? "text-amber-600 bg-amber-50/50 font-semibold" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Eye className="w-4 h-4 text-amber-500" />
                <span>Примерить в комнате</span>
              </button>
              <button
                onClick={() => navigateToSection("configurator")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === "configurator" 
                    ? "text-amber-600 bg-amber-50/50 font-semibold" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Wand2 className="w-4 h-4 text-amber-500" />
                <span>Конфигуратор узоров</span>
              </button>
              <button
                onClick={() => navigateToSection("advisor")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === "advisor" 
                    ? "text-amber-600 bg-amber-50/50 font-semibold" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <MessageSquare className="w-4 h-4 text-amber-500" />
                <span>ИИ-Стилист</span>
              </button>
            </nav>

            {/* Quick favorites & contact */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col text-right mr-2">
                <span className="text-[10px] font-mono text-slate-400">КОНСУЛЬТАЦИИ 24/7</span>
                <span className="text-sm font-semibold text-slate-800">+7 (800) 555-LOOM</span>
              </div>
              <div className="relative">
                <button 
                  onClick={() => navigateToSection('catalog')} 
                  className="p-2.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-rose-600 transition-all relative"
                >
                  <Heart className="w-5 h-5" />
                  {favorites.length > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                      {favorites.length}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <Hero onNavigate={navigateToSection} />

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">

        {/* 1. CATALOG SECTION */}
        <section id="catalog-section" className="scroll-mt-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-amber-600 font-mono text-xs uppercase tracking-widest font-semibold">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Элитная коллекция</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
                Каталог Ковров Ручной Работы
              </h2>
              <p className="text-slate-500 max-w-xl text-sm font-light">
                Каждое изделие уникально и соткано мастерами из натуральных гипоаллергенных волокон. Выберите стиль, форму или состав под ваш изысканный интерьер.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-4 self-start md:self-end text-sm bg-slate-100/80 p-1.5 rounded-lg border border-slate-200/50">
              <button 
                onClick={() => { setSelectedCategory("all"); setSelectedOrigin("all"); setMaxPrice(35000); }}
                className="px-3 py-1.5 rounded bg-white text-slate-700 shadow-xs text-xs font-medium hover:text-slate-900"
              >
                Сбросить фильтры
              </button>
              <div className="px-3 py-1.5 text-xs text-slate-500 flex items-center gap-1 font-mono">
                Найдено товаров: <strong className="text-slate-800">{filteredCarpets.length}</strong>
              </div>
            </div>
          </div>

          {/* FILTERS BAR */}
          <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Search */}
              <div className="relative">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                  Поиск
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Название, страна или состав..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                  Стиль / Направление
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/80 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
                >
                  <option value="all">Все направления</option>
                  <option value="traditional">Классические (Персидские)</option>
                  <option value="modern">Современные (Сканди / Хюгге)</option>
                  <option value="ethnic">Этнические и Рунические</option>
                  <option value="contemporary">Арт-модерн (Cyberpunk / Loft)</option>
                </select>
              </div>

              {/* Country of Origin */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                  Страна / Регион
                </label>
                <select
                  value={selectedOrigin}
                  onChange={(e) => setSelectedOrigin(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/80 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
                >
                  <option value="all">Все страны происхождения</option>
                  {uniqueOrigins.map(origin => (
                    <option key={origin} value={origin}>{origin}</option>
                  ))}
                </select>
              </div>

              {/* Sorting */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                  Сортировка
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full px-3 py-2.5 bg-slate-50/80 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
                >
                  <option value="popular">Сначала популярные</option>
                  <option value="price-asc">Цена: по возрастанию</option>
                  <option value="price-desc">Цена: по убыванию</option>
                  <option value="rating">По рейтингу покупателей</option>
                </select>
              </div>

            </div>

            {/* Price Range Slider */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="w-full sm:max-w-md space-y-2">
                <div className="flex justify-between text-xs text-slate-500 font-mono">
                  <span>Цена за кв.м:</span>
                  <span className="font-semibold text-slate-800">до {maxPrice.toLocaleString()} ₽/м²</span>
                </div>
                <input
                  type="range"
                  min="8000"
                  max="35000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>8 000 ₽</span>
                  <span>35 000 ₽</span>
                </div>
              </div>

              {/* Selected Filters Summary Tags */}
              <div className="flex flex-wrap gap-2 justify-end self-start sm:self-center">
                {selectedCategory !== "all" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-50 text-amber-800 text-xs font-medium border border-amber-100">
                    <span>Стиль: {selectedCategory}</span>
                    <button onClick={() => setSelectedCategory("all")} className="hover:text-amber-900 font-bold ml-1">×</button>
                  </span>
                )}
                {selectedOrigin !== "all" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-blue-50 text-blue-800 text-xs font-medium border border-blue-100">
                    <span>Регион: {selectedOrigin}</span>
                    <button onClick={() => setSelectedOrigin("all")} className="hover:text-blue-900 font-bold ml-1">×</button>
                  </span>
                )}
                {maxPrice < 35000 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 text-slate-800 text-xs font-medium border border-slate-200">
                    <span>Бюджет: &lt; {maxPrice} ₽</span>
                    <button onClick={() => setMaxPrice(35000)} className="hover:text-slate-900 font-bold ml-1">×</button>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* CARPETS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredCarpets.length > 0 ? (
              filteredCarpets.map((carpet) => {
                const isFavorite = favorites.includes(carpet.id);
                return (
                  <motion.div
                    key={carpet.id}
                    layout
                    id={`carpet-card-${carpet.id}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-xl hover:border-slate-200/80 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Visual Card Top representation of custom rug */}
                    <div className="relative aspect-[3/4] p-4 flex flex-col justify-between overflow-hidden">
                      {/* Artistic Canvas styling utilizing CSS Gradients representing weave style */}
                      <div 
                        className="absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-105" 
                        style={{ background: carpet.accentColor }} 
                      />
                      
                      {/* Overlay texturing */}
                      <div className="absolute inset-2 rounded-lg border border-white/20 z-0 flex items-center justify-center overflow-hidden">
                        <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center opacity-30">
                          <div className="w-16 h-16 border border-white/10 rotate-45" />
                        </div>
                        {/* Shimmer on hover */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        
                        {/* Visual fringes simulating a rug */}
                        <div className="absolute top-0 inset-x-0 h-2 flex justify-between px-4 opacity-30 text-white text-[4px] select-none">
                          {"||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||"}
                        </div>
                        <div className="absolute bottom-0 inset-x-0 h-2 flex justify-between px-4 opacity-30 text-white text-[4px] select-none">
                          {"||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||"}
                        </div>
                      </div>

                      {/* Header indicators */}
                      <div className="relative z-10 flex justify-between items-start">
                        <span className="text-[10px] font-mono font-medium bg-slate-950/85 text-amber-300 px-2.5 py-1 rounded-md tracking-wider uppercase border border-slate-800">
                          {carpet.categoryRu}
                        </span>
                        
                        <button
                          onClick={(e) => { e.stopPropagation(); toggleFavorite(carpet.id); }}
                          className={`p-2 rounded-full backdrop-blur-md transition-all ${
                            isFavorite 
                              ? "bg-rose-50 text-rose-600 border border-rose-100" 
                              : "bg-slate-950/40 text-white hover:bg-slate-950/60 border border-white/10"
                          }`}
                        >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>

                      {/* Visual density & pile height tag */}
                      <div className="relative z-10 flex flex-col gap-1 items-start">
                        {carpet.isPopular && (
                          <span className="inline-flex items-center gap-1 bg-amber-500 text-slate-950 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm shadow-sm mb-1">
                            <Flame className="w-3 h-3 fill-current" />
                            <span>Бестселлер</span>
                          </span>
                        )}
                        <span className="text-[10px] font-mono text-slate-200 bg-slate-950/50 backdrop-blur-xs px-2 py-0.5 rounded-sm">
                          {carpet.pileHeight}
                        </span>
                      </div>
                    </div>

                    {/* Description & Details Bottom */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">{carpet.originRu}</p>
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span className="text-xs font-bold text-slate-800">{carpet.rating}</span>
                          </div>
                        </div>

                        <h3 className="text-lg font-serif font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                          {carpet.nameRu}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 font-light">
                          {carpet.descriptionRu}
                        </p>
                      </div>

                      {/* Specs */}
                      <div className="grid grid-cols-2 gap-2 text-[10px] font-mono border-y border-slate-100 py-2 text-slate-500">
                        <div>
                          <span className="block text-slate-400">Состав:</span>
                          <span className="font-medium text-slate-700 truncate block">{carpet.materialsRu[0]}</span>
                        </div>
                        <div>
                          <span className="block text-slate-400">Узор:</span>
                          <span className="font-medium text-slate-700 uppercase block">{carpet.patternStyle}</span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between">
                          <span className="text-[10px] text-slate-400 font-mono uppercase">Цена за кв.м</span>
                          <span className="text-lg font-bold text-slate-900 font-serif">{carpet.pricePerSqm.toLocaleString()} ₽</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => {
                              setVisualizerCarpet(carpet);
                              navigateToSection("visualizer");
                            }}
                            className="py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium text-xs rounded-lg transition-all border border-slate-200/60 flex items-center justify-center gap-1.5 hover:text-slate-900"
                          >
                            <Eye className="w-3.5 h-3.5 text-amber-500" />
                            <span>Примерить</span>
                          </button>
                          
                          <button
                            onClick={() => setSelectedCarpet(carpet)}
                            className="py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
                          >
                            <span>Подробнее</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="col-span-full bg-white rounded-2xl border border-slate-250 p-12 text-center space-y-4">
                <SlidersHorizontal className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-serif font-bold text-slate-850">Ковров с такими параметрами не найдено</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  Попробуйте расширить диапазон бюджета, сбросить страну происхождения или изменить стиль.
                </p>
                <button
                  onClick={() => { setSelectedCategory("all"); setSelectedOrigin("all"); setMaxPrice(35000); setSearchQuery(""); }}
                  className="px-5 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-all"
                >
                  Сбросить все фильтры
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 2. ROOM VISUALIZER SECTION */}
        <section id="visualizer-section" className="scroll-mt-24 bg-slate-900 rounded-3xl p-6 sm:p-10 text-white space-y-10 relative overflow-hidden">
          {/* Subtle Ambient light from fireplace style */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono uppercase tracking-wider">
                <Eye className="w-3.5 h-3.5" />
                <span>Интерактивная 3D-примерочная</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-50">
                Виртуальный Показ в Интерьере
              </h2>
              <p className="text-slate-400 text-sm font-light">
                Выберите комнату из списка шаблонов и положите любой ковер на пол. Меняйте масштаб, вращайте ковер или переключайте коллекции, чтобы увидеть, как текстиль взаимодействует со светом и текстурой дерева.
              </p>
            </div>

            {/* Selected Carpet Quick Card Info */}
            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 backdrop-blur-md flex items-center gap-4 max-w-md w-full">
              <div className="w-14 h-18 rounded overflow-hidden relative flex-shrink-0" style={{ background: visualizerCarpet.accentColor }}>
                <div className="absolute inset-0 bg-black/10" />
                {/* Fringe mockup */}
                <div className="absolute top-0 inset-x-0 h-1 text-[2px] text-white">|||||||||</div>
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-mono text-amber-400">{visualizerCarpet.originRu}</span>
                <h4 className="text-sm font-bold font-serif text-slate-100">{visualizerCarpet.nameRu}</h4>
                <p className="text-xs text-slate-400">{visualizerCarpet.pileHeight} • {visualizerCarpet.pricePerSqm.toLocaleString()} ₽/м²</p>
              </div>
              <button 
                onClick={() => setPreorderCarpet(visualizerCarpet)}
                className="px-3 py-2 bg-amber-500 text-slate-950 rounded text-xs font-semibold hover:bg-amber-400 transition-colors flex items-center gap-1"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Заказать</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
            
            {/* Visualizer Interactive Screen Stage (7 Cols) */}
            <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex flex-col justify-between aspect-[16/10] overflow-hidden relative min-h-[350px]">
              
              {/* Virtual Stage Graphic representation of a room */}
              <div className="absolute inset-0 z-0 flex flex-col">
                
                {/* Wall rendering based on room selection */}
                <div className={`h-[45%] w-full ${visualizerRoom.imagePlaceholder} flex flex-col justify-between p-6 transition-all duration-500`}>
                  {/* Decorative Windows or Art Frame */}
                  <div className="flex justify-between items-start opacity-70">
                    <div className="w-24 h-16 border-2 border-slate-300/30 rounded flex items-center justify-center bg-slate-50/5">
                      <span className="text-[8px] text-slate-500 tracking-widest font-mono">OKHO</span>
                    </div>
                    {/* Simulated Neoclassical design panel / Painting */}
                    <div className="w-16 h-20 border border-amber-500/20 rounded-md bg-gradient-to-b from-slate-900 to-slate-950 flex flex-col justify-between p-1.5 text-[6px] text-slate-400">
                      <span className="font-serif">KNOT & LOOM</span>
                      <div className="w-full h-8 border border-white/5 bg-amber-500/5 rotate-12" />
                      <span>EXHIBIT</span>
                    </div>
                    <div className="w-24 h-16 border-2 border-slate-300/30 rounded flex items-center justify-center bg-slate-50/5">
                      <span className="text-[8px] text-slate-500 tracking-widest font-mono">OKHO</span>
                    </div>
                  </div>

                  {/* Room Style Accent Title */}
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-serif italic text-slate-600 font-medium">
                      Шаблон: {visualizerRoom.nameRu}
                    </span>
                    <div className="flex items-center gap-1.5 bg-slate-950/40 px-2.5 py-1 rounded-full text-[10px] text-slate-300 border border-white/5 font-mono">
                      <MapPin className="w-3 h-3 text-amber-500" />
                      <span>Люксовая планировка</span>
                    </div>
                  </div>
                </div>

                {/* Floor rendering with floor color and perspective lines */}
                <div 
                  className="h-[55%] w-full relative overflow-hidden transition-all duration-500 flex items-center justify-center"
                  style={{ backgroundColor: visualizerRoom.floorColor }}
                >
                  {/* Wooden plank lines or tiling grid */}
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:30px_30px]" />
                  <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-black/40 to-transparent" />

                  {/* THE REAL PERCEIVED 3D CARPET */}
                  <div 
                    className={`absolute z-10 w-64 h-84 ${visualizerRoom.perspectiveClass} pointer-events-auto rounded shadow-2xl flex flex-col justify-between p-4`}
                    style={{ 
                      background: visualizerCarpet.accentColor,
                      transform: `scale(${carpetScale}) rotate(${carpetRotation}deg)`,
                      boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.8)",
                    }}
                  >
                    {/* Simulated Carpet textures inside room */}
                    <div className="absolute inset-1.5 rounded border border-white/10 z-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border border-white/10 rotate-12" />
                      {/* Rug Fringes in room preview */}
                      <div className="absolute top-0 inset-x-0 h-1.5 flex justify-between px-2 text-[3px] text-white/40">
                        {"||||||||||||||||||||||||||||||||||||||||||"}
                      </div>
                      <div className="absolute bottom-0 inset-x-0 h-1.5 flex justify-between px-2 text-[3px] text-white/40">
                        {"||||||||||||||||||||||||||||||||||||||||||"}
                      </div>
                    </div>

                    <div className="relative z-10 flex justify-between text-[7px] text-white/50 tracking-wider">
                      <span>{visualizerCarpet.name}</span>
                      <span>{visualizerCarpet.origin}</span>
                    </div>
                    
                    <div className="relative z-10 flex justify-center text-[8px] text-amber-300 font-mono tracking-widest bg-black/35 px-1 rounded">
                      <span>{visualizerCarpet.pileHeight}</span>
                    </div>
                  </div>

                  {/* Ambient Shadows below furniture (e.g., Sofa base simulated shadow) */}
                  <div className="absolute top-2 left-6 right-6 h-6 bg-black/30 blur-md rounded-full pointer-events-none" />
                </div>
              </div>

              {/* Top-Right visual tools indicator overlay */}
              <div className="relative z-20 flex justify-between items-start">
                <span className="text-[10px] font-mono tracking-widest text-slate-400 bg-slate-950/80 px-2 py-1 rounded border border-slate-800">
                  ПРОЕКЦИЯ: ИНТЕРЬЕР
                </span>
                <div className="flex gap-1">
                  <button 
                    onClick={() => { setCarpetScale(1); setCarpetRotation(0); }}
                    className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded border border-slate-800 text-slate-300 hover:text-white"
                    title="Сбросить положение"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Bottom control panel overlay */}
              <div className="relative z-20 bg-slate-950/90 border border-slate-800 p-4 rounded-xl flex flex-wrap items-center justify-between gap-4">
                
                {/* Dynamic transformation settings */}
                <div className="flex items-center gap-6 flex-1 min-w-[280px]">
                  {/* Scale */}
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Scaling className="w-3 h-3 text-amber-400" />
                        Размер ковра (Масштаб)
                      </span>
                      <span className="text-amber-200 font-bold">{Math.round(carpetScale * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.6"
                      max="1.4"
                      step="0.05"
                      value={carpetScale}
                      onChange={(e) => setCarpetScale(Number(e.target.value))}
                      className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Rotation */}
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1">
                        <RefreshCw className="w-3 h-3 text-amber-400" />
                        Угол поворота
                      </span>
                      <span className="text-amber-200 font-bold">{carpetRotation}°</span>
                    </div>
                    <input
                      type="range"
                      min="-90"
                      max="90"
                      step="15"
                      value={carpetRotation}
                      onChange={(e) => setCarpetRotation(Number(e.target.value))}
                      className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Perspective hints */}
                <div className="text-[10px] font-mono text-slate-400 bg-slate-900/60 py-1.5 px-3 rounded border border-slate-800">
                  <span className="text-amber-400">Совет:</span> Вы можете перетаскивать ползунки для идеального ракурса.
                </div>

              </div>

            </div>

            {/* Selector Columns (4 Cols) */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-6">
              
              {/* Part 1: Choose Room */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold font-serif tracking-wide text-amber-400 uppercase">
                  1. Выберите интерьер
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {ROOM_TEMPLATES.map((room) => {
                    const isSelected = room.id === visualizerRoom.id;
                    return (
                      <button
                        key={room.id}
                        onClick={() => setVisualizerRoom(room)}
                        className={`p-3 rounded-xl text-left border transition-all ${
                          isSelected 
                            ? "border-amber-500 bg-amber-500/10" 
                            : "border-slate-800 bg-slate-900/50 hover:bg-slate-900"
                        }`}
                      >
                        <div className="w-full h-8 rounded mb-2 transition-all opacity-80" style={{ backgroundColor: room.floorColor }} />
                        <span className="block text-xs font-semibold text-slate-100">{room.nameRu}</span>
                        <span className="block text-[9px] text-slate-400 font-mono mt-0.5">{room.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Part 2: Choose Carpet */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-sm font-bold font-serif tracking-wide text-amber-400 uppercase">
                    2. Выберите ковер в комнату
                  </h3>
                  
                  {/* Miniature list */}
                  <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                    {CARPETS.map((carpet) => {
                      const isSelected = carpet.id === visualizerCarpet.id;
                      return (
                        <div
                          key={carpet.id}
                          onClick={() => setVisualizerCarpet(carpet)}
                          className={`p-2.5 rounded-lg border flex items-center gap-3 cursor-pointer transition-all ${
                            isSelected 
                              ? "border-amber-500 bg-slate-900" 
                              : "border-slate-850 hover:border-slate-800 bg-slate-950"
                          }`}
                        >
                          <div className="w-8 h-10 rounded flex-shrink-0" style={{ background: carpet.accentColor }} />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-bold text-slate-100 truncate">{carpet.nameRu}</h5>
                            <span className="block text-[9px] text-slate-400 truncate">{carpet.materialsRu[0]} • {carpet.originRu}</span>
                          </div>
                          {isSelected && (
                            <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-2">
                  <div className="flex justify-between items-baseline text-xs font-mono text-slate-400">
                    <span>Расчетная цена:</span>
                    <span className="text-sm font-bold text-slate-100">{visualizerCarpet.pricePerSqm.toLocaleString()} ₽/м²</span>
                  </div>
                  <button
                    onClick={() => setPreorderCarpet(visualizerCarpet)}
                    className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 text-xs font-bold rounded-lg tracking-wider uppercase transition-all"
                  >
                    Заказать данный ковер
                  </button>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 3. PATTERN CONFIGURATOR SECTION */}
        <section id="configurator-section" className="scroll-mt-24 space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-amber-600 font-mono text-xs uppercase tracking-widest font-semibold">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>Эксклюзивный пошив</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
              3D-Конфигуратор Индивидуального Ковра
            </h2>
            <p className="text-slate-500 max-w-2xl text-sm font-light">
              Не нашли нужную расцветку или размер? Спроектируйте авторский ковер. Наши ткачи воплотят узор в шерсти, бамбуке или натуральном шелке по вашим точным размерам.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Visualizer output on the left (5 Columns) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-150 p-6 shadow-sm flex flex-col justify-between aspect-square lg:aspect-auto">
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>ЖИВОЙ РЕНДЕРИНГ</span>
                  <span>KNOT & LOOM LAB</span>
                </div>

                {/* Custom Carpet Graphic display base */}
                <div className="relative aspect-square w-full rounded-2xl bg-slate-50 border border-slate-200/60 p-6 flex items-center justify-center overflow-hidden">
                  
                  {/* The Customized Rug container */}
                  <motion.div 
                    layoutId="custom-carpet-preview"
                    className={`relative z-10 w-4/5 h-4/5 flex flex-col justify-between p-6 shadow-xl transition-all duration-300 ${
                      customShape === "oval" ? "rounded-full" : customShape === "round" ? "rounded-full aspect-square w-4/5 h-auto" : "rounded-lg"
                    }`}
                    style={{ 
                      background: `radial-gradient(circle at center, ${customAccentColor} 0%, ${customBaseColor} 100%)`,
                      boxShadow: "0 20px 40px -10px rgba(0,0,0,0.3)"
                    }}
                  >
                    {/* Interwoven texture layout overlay */}
                    <div className="absolute inset-2 border border-white/20 rounded z-0 flex items-center justify-center overflow-hidden weave-bg-shimmer">
                      
                      {/* Dynamic pattern designs */}
                      {customPattern === "medallion" && (
                        <div className="w-24 h-24 rounded-full border-4 border-amber-400/40 flex items-center justify-center opacity-70">
                          <div className="w-16 h-16 rounded-full border-2 border-dashed border-amber-300/60 rotate-45 flex items-center justify-center">
                            <div className="w-8 h-8 bg-amber-400/20 rotate-12" />
                          </div>
                        </div>
                      )}

                      {customPattern === "abstract" && (
                        <div className="w-full h-full opacity-65 relative">
                          <div className="absolute top-2 left-4 w-12 h-20 bg-white/10 rounded-full blur-md" />
                          <div className="absolute bottom-6 right-8 w-24 h-12 bg-amber-500/10 rounded-full blur-lg" />
                          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-slate-500/10 rounded-full blur-md" />
                        </div>
                      )}

                      {customPattern === "geometric" && (
                        <div className="w-full h-full bg-[linear-gradient(45deg,rgba(255,255,255,0.05)_25%,transparent_25%,transparent_75%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05)),linear-gradient(45deg,rgba(255,255,255,0.05)_25%,transparent_25%,transparent_75%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05))] bg-[size:30px_30px] bg-[position:0_0,15px_15px] opacity-40" />
                      )}

                      {customPattern === "waves" && (
                        <div className="w-full h-full opacity-40 flex flex-col justify-around py-4">
                          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-white to-transparent" />
                          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-white to-transparent translate-x-4" />
                          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-white to-transparent -translate-x-4" />
                        </div>
                      )}

                      {/* Custom Carpet Fringes simulation */}
                      {customFringes && (
                        <>
                          <div className="absolute top-0 inset-x-0 h-2 flex justify-between px-6 opacity-40 text-white text-[5px] select-none">
                            {"||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||"}
                          </div>
                          <div className="absolute bottom-0 inset-x-0 h-2 flex justify-between px-6 opacity-40 text-white text-[5px] select-none">
                            {"||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||"}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Badge details on the custom carpet */}
                    <div className="relative z-10 flex justify-between items-start text-[8px] font-mono text-white/50">
                      <span>{customSize}</span>
                      <span className="uppercase">{customShape}</span>
                    </div>

                    <div className="relative z-10 text-center">
                      <span className="inline-block text-[9px] font-bold text-amber-300 font-mono tracking-widest bg-black/40 px-2 py-0.5 rounded">
                        {customMaterial === "bamboo-silk" ? "Шёлк бамбука" : customMaterial === "pure-wool" ? "Овечья шерсть" : "Шерсть и Шёлк"}
                      </span>
                    </div>
                  </motion.div>

                  {/* Ambient light effects under carpet */}
                  <div className="absolute bottom-6 inset-x-12 h-8 bg-slate-900/10 blur-xl rounded-full" />
                </div>
              </div>

              {/* Dynamic specs sum */}
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-3 mt-6">
                <div className="flex justify-between text-xs text-slate-500 font-mono">
                  <span>Расчетная плотность:</span>
                  <span className="font-semibold text-slate-800">{customDensity.toLocaleString()} узлов/м²</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-mono">
                  <span>Размер ковра:</span>
                  <span className="font-semibold text-slate-800">{customSize}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-slate-200">
                  <span className="text-xs font-bold text-slate-800 uppercase">Ориентировочная стоимость:</span>
                  <span className="text-xl font-bold font-serif text-amber-600">{calculateCustomPrice().toLocaleString()} ₽</span>
                </div>
              </div>

            </div>

            {/* Configurator settings form (7 Columns) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-150 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              
              <form onSubmit={handleCustomPreorder} className="space-y-6">
                <h3 className="text-lg font-serif font-bold text-slate-900 pb-3 border-b border-slate-100">
                  Параметры кастомизации
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* 1. Size Presets */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 font-mono">
                      Размер полотна
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "1.6 x 2.3 м", desc: "Спальня" },
                        { label: "2.0 x 3.0 м", desc: "Зал / Кабинет" },
                        { label: "3.0 x 4.0 м", desc: "Большой Холл" }
                      ].map(item => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setCustomSize(item.label)}
                          className={`p-2.5 rounded-lg border text-center transition-all ${
                            customSize === item.label 
                              ? "border-amber-500 bg-amber-50/50 text-amber-900 font-semibold" 
                              : "border-slate-200 hover:border-slate-350 text-slate-600 text-xs"
                          }`}
                        >
                          <span className="block text-xs">{item.label}</span>
                          <span className="block text-[8px] text-slate-400 mt-0.5">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Shape */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 font-mono">
                      Форма
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "rectangular" as const, name: "Прямоугольный" },
                        { id: "oval" as const, name: "Овальный" },
                        { id: "round" as const, name: "Круглый" }
                      ].map(item => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCustomShape(item.id)}
                          className={`p-2 rounded-lg border text-center text-xs transition-all ${
                            customShape === item.id 
                              ? "border-amber-500 bg-amber-50/50 text-amber-900 font-semibold" 
                              : "border-slate-200 hover:border-slate-350 text-slate-600"
                          }`}
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Base & Accent Color Picker with presets */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 font-mono">
                      Базовый тон ковра
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={customBaseColor}
                        onChange={(e) => setCustomBaseColor(e.target.value)}
                        className="w-10 h-10 border border-slate-200 rounded cursor-pointer p-0.5"
                      />
                      <div className="flex gap-1.5">
                        {["#1e293b", "#0f172a", "#1e3a8a", "#064e3b", "#7f1d1d"].map(color => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => setCustomBaseColor(color)}
                            className="w-6 h-6 rounded-full border border-slate-300"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 4. Accent Color */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 font-mono">
                      Цвет узора / акцент
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={customAccentColor}
                        onChange={(e) => setCustomAccentColor(e.target.value)}
                        className="w-10 h-10 border border-slate-200 rounded cursor-pointer p-0.5"
                      />
                      <div className="flex gap-1.5">
                        {["#f59e0b", "#fbcfe8", "#10b981", "#ccfbf1", "#f43f5e"].map(color => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => setCustomAccentColor(color)}
                            className="w-6 h-6 rounded-full border border-slate-300"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 5. Pattern Motif Style */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 font-mono">
                      Стиль плетения / Узор
                    </label>
                    <select
                      value={customPattern}
                      onChange={(e) => setCustomPattern(e.target.value as any)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      <option value="medallion">Персидский Медальон (Классический)</option>
                      <option value="abstract">Авангардные Акварельные разводы</option>
                      <option value="geometric">Геометрическая решетка (Ар-деко)</option>
                      <option value="waves">Дюнные Волны (Органический дзен)</option>
                    </select>
                  </div>

                  {/* 6. Density scale */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 font-mono">
                      Плотность узелков
                    </label>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Стандартная</span>
                        <span className="font-bold text-slate-700">{customDensity.toLocaleString()} узлов/м²</span>
                        <span>Элитная</span>
                      </div>
                      <input
                        type="range"
                        min="250000"
                        max="850000"
                        step="50000"
                        value={customDensity}
                        onChange={(e) => setCustomDensity(Number(e.target.value))}
                        className="w-full accent-amber-500 h-1 bg-slate-100 rounded-lg"
                      />
                    </div>
                  </div>

                  {/* 7. Materials */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 font-mono">
                      Состав нитей
                    </label>
                    <select
                      value={customMaterial}
                      onChange={(e) => setCustomMaterial(e.target.value as any)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      <option value="silk-wool">Смесь: Натуральный Шёлк и Горная Шерсть (Идеально)</option>
                      <option value="pure-wool">100% Новозеландская овечья шерсть (Тепло)</option>
                      <option value="bamboo-silk">100% Гипоаллергенный Бамбуковый Шёлк (Нежность)</option>
                    </select>
                  </div>

                  {/* 8. Fringes switch */}
                  <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Традиционная бахрома</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5">Вязаные вручную кисточки по краям</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={customFringes}
                      onChange={(e) => setCustomFringes(e.target.checked)}
                      className="w-5 h-5 accent-amber-500 cursor-pointer"
                    />
                  </div>

                </div>

                {/* Preorder Input Fields */}
                <div className="pt-6 border-t border-slate-100 space-y-4">
                  <h4 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">
                    Контакты для оформления заказа
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Ваше имя"
                      required
                      className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-850"
                    />
                    <input
                      type="tel"
                      placeholder="Ваш номер телефона"
                      required
                      className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-850"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={configLoading || configPreorderDone}
                  className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2"
                >
                  {configLoading ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Отправляем заказ на фабрику...</span>
                    </>
                  ) : configPreorderDone ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Заявка принята! Мастер свяжется с вами</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-amber-400" />
                      <span>Оформить заказ на индивидуальный пошив</span>
                    </>
                  )}
                </button>
              </form>

              {configPreorderDone && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-sm font-bold text-emerald-900">Вы успешно спроектировали ковер!</h5>
                    <p className="text-xs text-emerald-700 mt-1">
                      Мы передали техническую спецификацию (плотность {customDensity.toLocaleString()} узлов/м², размер {customSize}) главному технологу. В течение 15 минут наш дизайнер перезвонит вам для подтверждения раскладки цветов.
                    </p>
                  </div>
                </motion.div>
              )}

            </div>

          </div>
        </section>

        {/* 4. AI DESIGNER ADVISOR CHAT SECTION */}
        <section id="advisor-section" className="scroll-mt-24 bg-slate-900 text-white rounded-3xl p-6 sm:p-10 space-y-10 relative overflow-hidden">
          
          <div className="absolute inset-0 z-0 bg-radial from-slate-900 via-slate-950 to-slate-950 opacity-90" />
          
          {/* Fringes style backdrop ornament */}
          <div className="absolute top-0 inset-x-0 h-4 flex justify-between px-12 opacity-5 text-amber-400 text-[6px] select-none">
            {"||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||"}
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Advisor Column Presentation (5 Columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6 lg:border-r lg:border-slate-800 lg:pr-8">
              
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>ИИ-дизайнер интерьеров</span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-50">
                  Виртуальный Консультант салона «Loomy»
                </h2>

                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  Поговорите с нашим искусственным интеллектом, обученным тонкостям восточного ткачества и современным трендам. 
                </p>

                <div className="space-y-3 pt-4">
                  <p className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest">
                    Чем Loomy может помочь:
                  </p>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>Подберет ковер под цвет мебели и пола (паркет, плитка)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>Объяснит разницу между плотным персидским шёлком и мягкой шерстью хюгге</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>Рассчитает правильный размер ковра для гостиной или спальни</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Luxury Signature branding */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 text-sm font-serif font-bold">
                    L
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">ИИ Консультант Loomy</span>
                    <span className="block text-[10px] text-slate-500 font-mono">Сертифицирован Knot & Loom</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Advisor Interactive Chat Screen (7 Columns) */}
            <div className="lg:col-span-7 flex flex-col h-[520px] bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
              
              {/* Chat Title bar */}
              <div className="bg-slate-900 px-5 py-4 border-b border-slate-850 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">ЧАТ С ДИЗАЙНЕРОМ</h4>
                    <p className="text-[10px] text-slate-400 font-mono">Печатает мгновенно</p>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setChatMessages([
                      {
                        role: "assistant",
                        text: "Приветствую вас в салоне «Knot & Loom»! Меня зовут **Люми**, и я ваш личный ИИ-стилист. Помогу подобрать идеальный ковер под ваш интерьер, сориентирую по размерам, материалам или узорам. Какой стиль ковра или комнаты вас интересует?"
                      }
                    ]);
                  }}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-950 px-2 py-1 rounded border border-slate-800"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Очистить чат</span>
                </button>
              </div>

              {/* Chat Messages container */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                {chatMessages.map((msg, index) => {
                  const isAssistant = msg.role === "assistant";
                  return (
                    <div 
                      key={index} 
                      className={`flex gap-3 max-w-[85%] ${isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                    >
                      {/* Avatar */}
                      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-semibold ${
                        isAssistant ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-slate-800 text-slate-300"
                      }`}>
                        {isAssistant ? "L" : <User className="w-4 h-4" />}
                      </div>

                      {/* Msg bubble */}
                      <div className={`p-4 rounded-xl text-xs sm:text-sm leading-relaxed ${
                        isAssistant 
                          ? "bg-slate-900 text-slate-200 border border-slate-850 rounded-tl-none" 
                          : "bg-amber-500 text-slate-950 font-medium rounded-tr-none"
                      }`}>
                        {/* Format paragraph text or list simply */}
                        <div className="space-y-1 whitespace-pre-wrap">
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {chatLoading && (
                  <div className="flex gap-3 max-w-[80%] mr-auto">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center text-xs font-semibold animate-pulse">
                      L
                    </div>
                    <div className="p-4 bg-slate-900 text-slate-400 rounded-xl rounded-tl-none border border-slate-850 flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce" />
                      </div>
                      <span className="text-xs font-mono">Люми размышляет об интерьере...</span>
                    </div>
                  </div>
                )}
                
                <div ref={chatBottomRef} />
              </div>

              {/* Suggestions row overlay */}
              <div className="px-5 py-2.5 bg-slate-900/60 border-t border-slate-850 flex gap-2 overflow-x-auto select-none">
                {chatSuggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(s)}
                    className="flex-shrink-0 px-3 py-1 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded text-[11px] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Input row */}
              <div className="p-4 bg-slate-900 border-t border-slate-850 flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Например: Посоветуй прочный шелковый ковер на паркет цвета венге..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                  className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                />
                <button
                  onClick={() => handleSendMessage()}
                  className="p-3 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors flex-shrink-0 flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white border-t border-slate-900 pt-16 pb-12 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-900">
            
            {/* Col 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-amber-500 flex items-center justify-center text-slate-950 font-serif font-bold text-lg">
                  K
                </div>
                <span className="font-serif text-lg font-bold tracking-tight text-slate-100">
                  KNOT & LOOM
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Создаем изысканные акценты для вашего дома с 2001 года. Традиции персидского, непальского и скандинавского ткачества в современном прочтении.
              </p>
              <div className="flex gap-3 text-slate-500 text-xs font-mono">
                <span>© 2026 Knot & Loom Inc.</span>
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-mono tracking-wider text-amber-400 uppercase">
                КОЛЛЕКЦИИ КОВРОВ
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><button onClick={() => { setSelectedCategory("traditional"); navigateToSection("catalog"); }} className="hover:text-amber-300 text-left">Персидская классика</button></li>
                <li><button onClick={() => { setSelectedCategory("modern"); navigateToSection("catalog"); }} className="hover:text-amber-300 text-left">Скандинавский хюгге</button></li>
                <li><button onClick={() => { setSelectedCategory("ethnic"); navigateToSection("catalog"); }} className="hover:text-amber-300 text-left">Этнические узоры Алтая</button></li>
                <li><button onClick={() => { setSelectedCategory("contemporary"); navigateToSection("catalog"); }} className="hover:text-amber-300 text-left">Кибернетический Арт-деко</button></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-mono tracking-wider text-amber-400 uppercase">
                СЕРВИСНЫЙ ЦЕНТР
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#visualizer-section" className="hover:text-amber-300">Бесплатная примерка дома</a></li>
                <li><a href="#configurator-section" className="hover:text-amber-300">Калькулятор индивидуальных заказов</a></li>
                <li><span className="text-slate-500">Бережная чистка элитных ковров</span></li>
                <li><span className="text-slate-500">Гарантийное обслуживание (25 лет)</span></li>
              </ul>
            </div>

            {/* Col 4 */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-mono tracking-wider text-amber-400 uppercase">
                КОНТАКТЫ & ШОУРУМ
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Москва, Пречистенская набережная, дом 17с2 <br />
                Ежедневно с 10:00 до 22:00
              </p>
              <p className="text-xs font-bold text-amber-200">
                info@knotandloom.ru
              </p>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-4">
            <div>
              <span>Все права защищены. Дизайн сайта разработан в AI Studio.</span>
            </div>
            <div className="flex gap-4">
              <span className="hover:text-slate-400 cursor-pointer">Политика конфиденциальности</span>
              <span className="hover:text-slate-400 cursor-pointer">Договор оферты</span>
            </div>
          </div>
        </div>
      </footer>

      {/* DETAIL MODAL FOR SPECIFIC CARPET */}
      <AnimatePresence>
        {selectedCarpet && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Background glass overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCarpet(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" 
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedCarpet(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-all z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column visual (5 columns) */}
              <div 
                className="md:col-span-5 p-6 flex flex-col justify-between text-white relative min-h-[300px]"
                style={{ background: selectedCarpet.accentColor }}
              >
                {/* Woven textures ornament */}
                <div className="absolute inset-4 rounded-xl border border-white/20 flex items-center justify-center overflow-hidden">
                  <div className="w-24 h-24 rounded-full border border-white/10 rotate-45" />
                  {/* Fringes */}
                  <div className="absolute top-0 inset-x-0 h-2 flex justify-between px-4 text-[4px] text-white/40">|||||||||||||||||||||||||||||</div>
                  <div className="absolute bottom-0 inset-x-0 h-2 flex justify-between px-4 text-[4px] text-white/40">|||||||||||||||||||||||||||||</div>
                </div>

                <div className="relative z-10 flex justify-between items-start text-[10px] font-mono text-white/60">
                  <span>KNOT & LOOM</span>
                  <span>ORIGINAL RUG</span>
                </div>

                <div className="relative z-10 text-center space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-amber-300 bg-black/40 px-2.5 py-0.5 rounded">
                    {selectedCarpet.categoryRu}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-slate-100">{selectedCarpet.nameRu}</h3>
                  <p className="text-xs text-slate-300 font-light italic">Страна происхождения: {selectedCarpet.originRu}</p>
                </div>

                <div className="relative z-10 bg-black/30 backdrop-blur-xs p-3 rounded-lg text-center text-xs font-mono">
                  <span>Высота ворса: {selectedCarpet.pileHeight}</span>
                </div>
              </div>

              {/* Right Column details (7 columns) */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-slate-400 font-mono uppercase tracking-widest">{selectedCarpet.originRu}</span>
                    <h2 className="text-2xl font-serif font-bold text-slate-900">{selectedCarpet.name}</h2>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed font-light">
                    {selectedCarpet.descriptionRu}
                  </p>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">ТЕХНИЧЕСКИЕ СПЕЦИФИКАЦИИ</h4>
                    <div className="grid grid-cols-2 gap-4 text-xs font-mono bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-600">
                      <div>
                        <span className="block text-slate-400 text-[10px]">Материал нити:</span>
                        <span className="font-semibold text-slate-800">{selectedCarpet.materialsRu.join(", ")}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[10px]">Плотность узелков:</span>
                        <span className="font-semibold text-slate-800">{selectedCarpet.knotDensity || "Высокая плотность"}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[10px]">Цветовая палитра:</span>
                        <span className="font-semibold text-slate-800">{selectedCarpet.colorsRu.join(", ")}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[10px]">Высота ворса:</span>
                        <span className="font-semibold text-slate-800">{selectedCarpet.pileHeight}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <span className="block text-[10px] text-slate-400 font-mono uppercase">Розничная цена за кв.м</span>
                    <span className="text-2xl font-bold text-slate-900 font-serif">{selectedCarpet.pricePerSqm.toLocaleString()} ₽</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setVisualizerCarpet(selectedCarpet);
                        setSelectedCarpet(null);
                        navigateToSection("visualizer");
                      }}
                      className="px-4 py-3 border border-slate-200 hover:border-slate-400 rounded-lg text-slate-700 text-xs font-medium transition-all flex items-center gap-1.5 hover:bg-slate-50"
                    >
                      <Eye className="w-4 h-4 text-amber-500" />
                      <span>Примерить в 3D</span>
                    </button>

                    <button
                      onClick={() => {
                        setPreorderCarpet(selectedCarpet);
                        setSelectedCarpet(null);
                      }}
                      className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition-all"
                    >
                      Купить / Оформить заказ
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* STANDARD ORDER MODAL */}
      <AnimatePresence>
        {preorderCarpet && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePreorderModal}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" 
            />

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-slate-200 shadow-2xl z-10 space-y-6"
            >
              <button 
                onClick={closePreorderModal}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2 text-center">
                <span className="inline-flex items-center gap-1.5 text-xs text-amber-600 font-mono uppercase tracking-wider bg-amber-50 px-2.5 py-0.5 rounded">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Оформление заказа</span>
                </span>
                <h3 className="text-xl font-serif font-bold text-slate-900">Заказ ковра {preorderCarpet.nameRu}</h3>
                <p className="text-xs text-slate-500 font-light">Доставим бесплатно на дом для примерки со всеми образцами</p>
              </div>

              {!preorderSubmitted ? (
                <form onSubmit={handlePreorderSubmit} className="space-y-4">
                  {/* Select sizes */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">
                      Выберите необходимый размер
                    </label>
                    <select
                      value={preorderSize}
                      onChange={(e) => setPreorderSize(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      <option value="1.6 x 2.3 м">1.6 x 2.3 м (Спальня) — {(preorderCarpet.pricePerSqm * 3.68).toLocaleString()} ₽</option>
                      <option value="2.0 x 3.0 м">2.0 x 3.0 м (Средний зал) — {(preorderCarpet.pricePerSqm * 6.0).toLocaleString()} ₽</option>
                      <option value="3.0 x 4.0 м">3.0 x 4.0 м (Большой холл) — {(preorderCarpet.pricePerSqm * 12.0).toLocaleString()} ₽</option>
                    </select>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">
                      Ваше Имя
                    </label>
                    <input
                      type="text"
                      placeholder="Иван Петров"
                      required
                      value={preorderName}
                      onChange={(e) => setPreorderName(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">
                      Ваш телефон
                    </label>
                    <input
                      type="tel"
                      placeholder="+7 (999) 123-4567"
                      required
                      value={preorderPhone}
                      onChange={(e) => setPreorderPhone(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800"
                    />
                  </div>

                  {/* Summary row */}
                  <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-xl text-xs space-y-1.5">
                    <div className="flex justify-between text-slate-500">
                      <span>Стоимость за кв.м:</span>
                      <span className="font-semibold">{preorderCarpet.pricePerSqm.toLocaleString()} ₽</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Выбранный размер:</span>
                      <span className="font-semibold">{preorderSize}</span>
                    </div>
                    <div className="flex justify-between text-slate-800 font-bold border-t border-amber-200/50 pt-2 text-sm">
                      <span>ИТОГО К ОПЛАТЕ:</span>
                      <span className="text-amber-700">
                        {preorderSize === "1.6 x 2.3 м" 
                          ? (preorderCarpet.pricePerSqm * 3.68).toLocaleString() 
                          : preorderSize === "2.0 x 3.0 м" 
                          ? (preorderCarpet.pricePerSqm * 6.0).toLocaleString() 
                          : (preorderCarpet.pricePerSqm * 12.0).toLocaleString()} ₽
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg tracking-wider uppercase transition-all"
                  >
                    Подтвердить бронь для примерки
                  </button>
                </form>
              ) : (
                <div className="text-center p-4 space-y-4">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                  <div className="space-y-1.5">
                    <h4 className="text-lg font-serif font-bold text-slate-900">Заказ успешно забронирован!</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-light">
                      Уважаемый <strong>{preorderName}</strong>, мы зарезервировали ковер {preorderCarpet.nameRu} (размер {preorderSize}) на нашем складе. Менеджер шоурума позвонит вам по номеру <strong>{preorderPhone}</strong> в ближайшие 5-10 минут для согласования удобного времени бесплатной доставки и примерки.
                    </p>
                  </div>
                  <button
                    onClick={closePreorderModal}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all"
                  >
                    Вернуться в бутик
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
