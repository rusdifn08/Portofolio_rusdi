import React, { useState, useEffect, useMemo } from "react";
import {
  Home,
  BookOpen,
  Wrench,
  User,
  Search,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Flame,
  Droplets,
  Thermometer,
  Clock,
  Coffee,
  CheckCircle2,
  Sparkles,
  Printer,
  ShoppingBag,
  Sliders,
  Award,
  ChevronRight,
} from "lucide-react";
import MobileDemoStudio from "../mobile/MobileDemoStudio";

const BREWERS = [
  { id: "all", name: "Semua", country: "ID/INT", img: "/demos/coffe-labs/logo.webp" },
  { id: "tetsu", name: "Tetsu", fullName: "Tetsu Kasuya", country: "JP", img: "/demos/coffe-labs/brewers/tetsu.webp" },
  { id: "mikael", name: "Mikael", fullName: "Mikael Jasin", country: "ID", img: "/demos/coffe-labs/brewers/mikael.webp" },
  { id: "james", name: "James", fullName: "James Hoffmann", country: "GB", img: "/demos/coffe-labs/brewers/james.webp" },
  { id: "anthony", name: "Anthony", fullName: "Anthony Douglas", country: "AU", img: "/demos/coffe-labs/brewers/anthony.webp" },
  { id: "carlos", name: "Carlos", fullName: "Carlos Escobar", country: "CL", img: "/demos/coffe-labs/brewers/carlos.webp" },
  { id: "agnieszka", name: "Agnieszka", fullName: "Agnieszka Rojewska", country: "PL", img: "/demos/coffe-labs/brewers/agnieszka.webp" },
];

const BEANS = [
  {
    id: "flores",
    name: "Flores Bajawa",
    origin: "NTT · 1.500 mdpl",
    process: "Full Washed",
    notes: "Dark Chocolate · Nutty · Mandarin",
    roastDays: 7,
    freshness: "Peak Aroma",
    img: "/demos/coffe-labs/beans/flores-bajawa.webp",
  },
  {
    id: "preanger",
    name: "Java Preanger",
    origin: "Jawa Barat · 1.400 mdpl",
    process: "Natural Anaerob",
    notes: "Brown Sugar · Peach · Jasmine",
    roastDays: 9,
    freshness: "Sweet Spot",
    img: "/demos/coffe-labs/beans/java-preanger.webp",
  },
  {
    id: "wamena",
    name: "Papua Wamena",
    origin: "Pegunungan Jayawijaya",
    process: "Honey Process",
    notes: "Caramel · Red Plum · Silky Body",
    roastDays: 11,
    freshness: "Ready Brew",
    img: "/demos/coffe-labs/beans/papua-wamena.webp",
  },
  {
    id: "bali",
    name: "Bali Ulian",
    origin: "Kintamani · 1.350 mdpl",
    process: "Carbonic Maceration",
    notes: "Tangerine · Honey · Floral Finish",
    roastDays: 6,
    freshness: "Resting Done",
    img: "/demos/coffe-labs/beans/bali-ulian.webp",
  },
];

const RECIPES = [
  {
    id: "tetsu-46",
    brewerId: "tetsu",
    brewer: "Tetsu Kasuya",
    country: "JP",
    title: "Metode 4:6 Sweet Precision (V60)",
    method: "V60",
    dose: 20,
    water: 300,
    temp: 92,
    clicks: "24 Klik (Coarse)",
    notes: ["Sweet Apricot", "Clean Tea", "Balanced"],
    durationSec: 165,
    steps: [
      { label: "1. Blooming First 40%", targetG: 60, endSec: 45, tip: "Tuang melingkar lembut untuk mengunci kemanisan awal." },
      { label: "2. Second Pour Balance", targetG: 120, endSec: 90, tip: "Jaga tinggi aliran air konstan di tengah bed." },
      { label: "3. Body & Clarity Pour 1", targetG: 210, endSec: 130, tip: "Tuang spiral halus saat permukaan air turun 30%." },
      { label: "4. Final Drawdown", targetG: 300, endSec: 165, tip: "Swirl ringan 1x agar ekstraksi rata." },
    ],
  },
  {
    id: "mikael-wbc",
    brewerId: "mikael",
    brewer: "Mikael Jasin",
    country: "ID",
    title: "WBC Mindful Signature Pour",
    method: "Origami",
    dose: 15,
    water: 240,
    temp: 93,
    clicks: "21 Klik (Med-Fine)",
    notes: ["Bergamot", "Ripe Peach", "Silky"],
    durationSec: 150,
    steps: [
      { label: "1. Blooming & Gentle Swirl", targetG: 45, endSec: 40, tip: "Tuang 45g perlahan lalu goyangkan dripper 2x." },
      { label: "2. First Sweetness Pour", targetG: 140, endSec: 85, tip: "Aliran stabil 5g/detik memutar keluar." },
      { label: "3. Melodrip Clarity Pour", targetG: 240, endSec: 150, tip: "Tuang rendah untuk kejernihan rasa akhir." },
    ],
  },
  {
    id: "hoffmann-v60",
    brewerId: "james",
    brewer: "James Hoffmann",
    country: "GB",
    title: "1-Cup Thermal V60 Reference",
    method: "V60",
    dose: 15,
    water: 250,
    temp: 96,
    clicks: "20 Klik (Med-Fine)",
    notes: ["Florals", "Citrus Zest", "High Clarity"],
    durationSec: 155,
    steps: [
      { label: "1. High-Temp Bloom", targetG: 50, endSec: 45, tip: "Basahi seluruh bubuk kopi merata + swirl lembut." },
      { label: "2. Pulse Pour Phase 1", targetG: 150, endSec: 95, tip: "Pertahankan ketinggian air pada dripper." },
      { label: "3. Final Swirl & Drawdown", targetG: 250, endSec: 155, tip: "Ratakan dinding filter agar tidak menempel." },
    ],
  },
  {
    id: "japanese-iced",
    brewerId: "carlos",
    brewer: "Carlos Escobar",
    country: "CL",
    title: "Japanese Iced Flash Brew",
    method: "Japanese Iced",
    dose: 18,
    water: 260,
    temp: 94,
    clicks: "18 Klik (Fine-Med)",
    notes: ["Sparkling Berry", "Yuzu", "Crisp"],
    durationSec: 140,
    steps: [
      { label: "1. Bloom Over 100g Ice", targetG: 45, endSec: 35, tip: "Siapkan 100g es batu di server bawah." },
      { label: "2. Vibrant Acid Pour", targetG: 105, endSec: 85, tip: "Tuang agresif agar aromatik buah terekstrak." },
      { label: "3. Cold Lock Finish", targetG: 160, endSec: 140, tip: "Aduk server hingga es larut seimbang." },
    ],
  },
];

const BREW_DIAGNOSIS = {
  sour: {
    label: "Terlalu Asam (Under-extracted)",
    cause: "Ekstraksi kurang tinggi sehingga asam buah dominan tanpa kemanisan karamel.",
    fix: "Haluskan gilingan 2–3 klik (-45 µm), naikkan suhu +2°C, dan panjangkan bloom +10 detik.",
    targetEy: "Naikkan EY dari 17.4% → 20.1%",
  },
  bitter: {
    label: "Terlalu Pahit (Over-extracted)",
    cause: "Soluble pahit terekstrak berlebihan akibat gilingan terlalu halus atau air terlalu panas.",
    fix: "Kasarkan gilingan 2–3 klik (+50 µm), turunkan suhu air ke 90–91°C, kurangi agitasi swirl.",
    targetEy: "Turunkan EY dari 23.2% → 20.5%",
  },
  watery: {
    label: "Encer / Body Tipis",
    cause: "Rasio air terlalu tinggi atau laju tuang terlalu cepat sehingga channeling.",
    fix: "Gunakan rasio lebih rapat 1:15 (16g : 240ml) dan perlambat tuang menjadi 4–5 g/detik.",
    targetEy: "Naikkan TDS dari 1.15% → 1.38%",
  },
  sweet: {
    label: "Sweet Spot! Ekstraksi Seimbang",
    cause: "Harmoni sempurna antara keasaman cerah, sweetness gula tebu, dan aftertaste bersih.",
    fix: "Simpan parameter gilingan & profil air ke Jurnal Seduh Anda sebagai acuan juara!",
    targetEy: "EY Optimal 20.4% · TDS 1.36%",
  },
};

const POS_MENU = [
  { id: "p1", name: "V60 Flores Bajawa", price: 32000 },
  { id: "p2", name: "Japanese Iced Preanger", price: 36000 },
  { id: "p3", name: "Magic Oat Signature", price: 38000 },
  { id: "p4", name: "Butter Croissant", price: 28000 },
];

const formatMMSS = (sec) => {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
};

const CaffeLabsMobileDemo = () => {
  const queryTab =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("tab")
      : null;

  const [activeTab, setActiveTab] = useState(
    ["home", "recipes", "brew", "toolkit", "profile"].includes(queryTab)
      ? queryTab
      : "home"
  );
  const [selectedMethod, setSelectedMethod] = useState("V60");
  const [selectedBrewerFilter, setSelectedBrewerFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeRecipeId, setActiveRecipeId] = useState("mikael-wbc");
  const [elapsedSec, setElapsedSec] = useState(16);
  const [timerRunning, setTimerRunning] = useState(false);
  const [ratio, setRatio] = useState(16);

  // Toolkit states
  const [toolkitMode, setToolkitMode] = useState("doctor"); // doctor | grinder | pos
  const [selectedSymptom, setSelectedSymptom] = useState("sweet");
  const [micronSetting, setMicronSetting] = useState(640);
  const [posCart, setPosCart] = useState({ p1: 1, p3: 1 });
  const [showReceipt, setShowReceipt] = useState(false);
  const [brewCount, setBrewCount] = useState(142);

  const currentRecipe = useMemo(
    () => RECIPES.find((r) => r.id === activeRecipeId) || RECIPES[1],
    [activeRecipeId]
  );

  // Timer tick when in interactive mode
  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= currentRecipe.durationSec) {
          setTimerRunning(false);
          setBrewCount((c) => c + 1);
          return currentRecipe.durationSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, currentRecipe.durationSec]);

  const handleSelectRecipeToBrew = (recipe) => {
    setActiveRecipeId(recipe.id);
    setElapsedSec(16);
    setTimerRunning(false);
    setActiveTab("brew");
  };

  const renderBottomBar = (currentScreenId, interactive) => (
    <div className="relative shrink-0 bg-white border-t border-[#E8DFD8] px-2 pt-1.5 pb-4 flex items-end justify-around z-20">
      {[
        { id: "home", icon: Home, label: "Beranda" },
        { id: "recipes", icon: BookOpen, label: "Resep" },
      ].map((item) => {
        const Icon = item.icon;
        const active = currentScreenId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && setActiveTab(item.id)}
            className={`flex flex-col items-center gap-0.5 px-2 py-0.5 text-[10px] font-medium transition-colors ${
              active ? "text-[#6B4423] font-semibold" : "text-[#8F857D]"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        );
      })}

      {/* Center Elevated Dripper Button */}
      <button
        type="button"
        disabled={!interactive}
        onClick={() => interactive && setActiveTab("brew")}
        className={`-mt-5 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-[#F9F6F0] transition-transform cursor-pointer ${
          currentScreenId === "brew"
            ? "bg-[#6B4423] text-white scale-105"
            : "bg-[#ECA400] text-white hover:scale-105"
        }`}
        aria-label="Live Seduh"
      >
        <Coffee className="w-5 h-5" />
      </button>

      {[
        { id: "toolkit", icon: Wrench, label: "Lab & POS" },
        { id: "profile", icon: User, label: "Barista" },
      ].map((item) => {
        const Icon = item.icon;
        const active = currentScreenId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && setActiveTab(item.id)}
            className={`flex flex-col items-center gap-0.5 px-2 py-0.5 text-[10px] font-medium transition-colors ${
              active ? "text-[#6B4423] font-semibold" : "text-[#8F857D]"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );

  const renderMobileScreen = (screenId, interactive = true) => {
    const filteredRecipes = RECIPES.filter((r) => {
      const matchBrewer =
        selectedBrewerFilter === "all" || r.brewerId === selectedBrewerFilter;
      const matchSearch =
        !searchQuery ||
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.brewer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchBrewer && matchSearch;
    });

    const targetWaterScaled = Math.round(currentRecipe.dose * ratio);
    const brewRatioProgress = Math.min(
      1,
      elapsedSec / Math.max(1, currentRecipe.durationSec)
    );
    const liveWaterPoured = Math.round(targetWaterScaled * brewRatioProgress);

    const diag = BREW_DIAGNOSIS[selectedSymptom] || BREW_DIAGNOSIS.sweet;

    const posTotal = POS_MENU.reduce(
      (sum, item) => sum + (posCart[item.id] || 0) * item.price,
      0
    );

    return (
      <div className="flex-1 min-h-0 flex flex-col bg-[#F9F6F0] text-[#332B25]">
        <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-2 pb-4 space-y-3.5">
          {screenId === "home" && (
            <>
              {/* Header Barista Profile */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/rusdi-photo.webp"
                    alt="Rusdi"
                    className="w-10 h-10 rounded-full object-cover object-top bg-[#E8DFD8] border border-[#6B4423]/25"
                  />
                  <div>
                    <div className="text-[11px] text-[#8F857D] font-medium">
                      Selamat pagi, Q-Grader
                    </div>
                    <div className="text-sm font-bold text-[#332B25]">
                      Barista Rusdi · Lv.12
                    </div>
                  </div>
                </div>

                <div className="px-2.5 py-1 rounded-full bg-white border border-[#E8DFD8] flex items-center gap-1 shadow-xs">
                  <Flame className="w-3.5 h-3.5 text-[#ECA400]" />
                  <span className="text-[11px] font-bold text-[#6B4423]">
                    14 Hari
                  </span>
                </div>
              </div>

              {/* Hero Recommender Banner */}
              <div className="rounded-2xl bg-gradient-to-br from-[#6B4423] to-[#4A2E17] text-white p-4 shadow-md space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold tracking-wide text-[#ECA400]">
                    SMART BEAN RECOMMENDER
                  </span>
                  <img
                    src="/demos/coffe-labs/logo.webp"
                    alt="Logo"
                    className="w-6 h-6 rounded-full object-contain bg-white/90 p-0.5"
                  />
                </div>
                <div className="text-base font-bold leading-snug">
                  Seduh Kopi Presisi, Standar Juara Dunia
                </div>
                <div className="text-[11px] text-white/80">
                  500+ Resep WBC · Brew Doctor AI · Offline Thermal POS
                </div>
                <div className="flex gap-2 pt-0.5">
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && setActiveTab("brew")}
                    className="px-3 py-1.5 rounded-xl bg-[#ECA400] text-[#332B25] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Mulai Seduh V60</span>
                  </button>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && setActiveTab("recipes")}
                    className="px-3 py-1.5 rounded-xl bg-white/15 text-white text-[11px] font-semibold cursor-pointer"
                  >
                    500+ Resep
                  </button>
                </div>
              </div>

              {/* Quick Access Grid */}
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: "Resep", icon: BookOpen, bg: "#FFF3D6", color: "#9A6700", action: () => setActiveTab("recipes") },
                  { label: "Brew AI", icon: Sparkles, bg: "#EDE4DC", color: "#6B4423", action: () => { setToolkitMode("doctor"); setActiveTab("toolkit"); } },
                  { label: "Grinder", icon: Sliders, bg: "#E3F2FD", color: "#1565C0", action: () => { setToolkitMode("grinder"); setActiveTab("toolkit"); } },
                  { label: "Kasir POS", icon: ShoppingBag, bg: "#E8F5E9", color: "#2E7D32", action: () => { setToolkitMode("pos"); setActiveTab("toolkit"); } },
                ].map((q) => {
                  const Icon = q.icon;
                  return (
                    <button
                      key={q.label}
                      type="button"
                      disabled={!interactive}
                      onClick={() => interactive && q.action()}
                      className="rounded-xl bg-white border border-[#E8DFD8] p-2 flex flex-col items-center gap-1 shadow-xs cursor-pointer"
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: q.bg, color: q.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#332B25]">
                        {q.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Metode Seduh Pills */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#332B25]">
                    18 Metode Seduh Aktif
                  </span>
                  <span className="text-[10px] font-semibold text-[#6B4423]">
                    {selectedMethod} Selected
                  </span>
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {["V60", "Origami", "AeroPress", "Japanese Iced", "Espresso"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      disabled={!interactive}
                      onClick={() => interactive && setSelectedMethod(m)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap border cursor-pointer ${
                        selectedMethod === m
                          ? "bg-[#6B4423] border-[#6B4423] text-white"
                          : "bg-white border-[#E8DFD8] text-[#6B4423]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Biji Nusantara Stash Cards */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#332B25]">
                    Stok Biji Nusantara &amp; Freshness
                  </span>
                  <span className="text-[10px] text-[#8F857D]">Degassing Track</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {BEANS.slice(0, 2).map((bean) => (
                    <div
                      key={bean.id}
                      className="rounded-xl bg-white border border-[#E8DFD8] p-2.5 space-y-2 shadow-xs"
                    >
                      <div className="relative rounded-lg overflow-hidden bg-[#F4EFE6] aspect-square">
                        <img
                          src={bean.img}
                          alt={bean.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#332B25]/85 text-white text-[9px] font-semibold">
                          Day {bean.roastDays}
                        </span>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#332B25] truncate">
                          {bean.name}
                        </div>
                        <div className="text-[10px] text-[#8F857D] truncate">
                          {bean.process}
                        </div>
                        <div className="mt-1 text-[10px] font-semibold text-[#6B4423]">
                          ✓ {bean.freshness}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {screenId === "recipes" && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#332B25]">
                  Pustaka Resep Juara
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-[#ECA400]/20 text-[#6B4423] text-[10px] font-bold">
                  500+ WBC/WBrC
                </span>
              </div>

              {/* Barista Spotlight */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-[#8F857D] uppercase tracking-wider">
                  Barista Spotlight
                </div>
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {BREWERS.map((b) => {
                    const active = selectedBrewerFilter === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        disabled={!interactive}
                        onClick={() => interactive && setSelectedBrewerFilter(b.id)}
                        className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <div
                          className={`relative w-11 h-11 rounded-full p-0.5 border-2 ${
                            active ? "border-[#ECA400]" : "border-[#E8DFD8]"
                          }`}
                        >
                          <img
                            src={b.img}
                            alt={b.name}
                            className="w-full h-full rounded-full object-cover bg-white"
                          />
                          <span className="absolute -bottom-0.5 -right-1 px-1 rounded bg-[#332B25] text-white text-[8px] font-bold">
                            {b.country}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-semibold ${
                            active ? "text-[#6B4423]" : "text-[#8F857D]"
                          }`}
                        >
                          {b.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search Input */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#E8DFD8]">
                <Search className="w-3.5 h-3.5 text-[#8F857D]" />
                <input
                  type="text"
                  readOnly={!interactive}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama resep, brewer, dripper..."
                  className="w-full bg-transparent text-xs text-[#332B25] focus:outline-none"
                />
              </div>

              {/* Recipes List */}
              <div className="space-y-2.5">
                {filteredRecipes.map((r) => {
                  const brewerObj = BREWERS.find((b) => b.id === r.brewerId);
                  return (
                    <div
                      key={r.id}
                      className="rounded-2xl bg-white border border-[#E8DFD8] p-3 space-y-2 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {brewerObj && (
                            <img
                              src={brewerObj.img}
                              alt={r.brewer}
                              className="w-7 h-7 rounded-full object-cover border border-[#E8DFD8]"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#8F857D] truncate">
                              {r.brewer} · {r.country}
                            </div>
                            <div className="text-xs font-bold text-[#332B25] truncate">
                              {r.title}
                            </div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-[#F9F6F0] border border-[#E8DFD8] text-[10px] font-bold text-[#6B4423]">
                          {r.method}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[10px] font-semibold text-[#6B4423]">
                        <span className="px-2 py-0.5 rounded bg-[#FFF8E1]">
                          {r.dose}g : {r.water}ml
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#E3F2FD] text-[#1565C0]">
                          {r.temp}°C
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#F3ECE6] truncate">
                          {r.clicks}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-[#E8DFD8]/70">
                        <span className="text-[10px] text-[#8F857D] truncate">
                          {r.notes.join(" · ")}
                        </span>
                        <button
                          type="button"
                          disabled={!interactive}
                          onClick={() => interactive && handleSelectRecipeToBrew(r)}
                          className="px-2.5 py-1 rounded-lg bg-[#6B4423] text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <span>Seduh</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {screenId === "brew" && (
            <>
              <div className="text-center space-y-0.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#9A7B4F]">
                  LIVE GUIDED POUR · {currentRecipe.method}
                </div>
                <h2 className="text-sm font-bold text-[#332B25] truncate">
                  {currentRecipe.title}
                </h2>
                <div className="text-[11px] text-[#8F857D]">
                  {currentRecipe.brewer} · {currentRecipe.temp}°C ·{" "}
                  {currentRecipe.clicks}
                </div>
              </div>

              {/* Circular Progress Timer */}
              <div className="flex flex-col items-center py-1">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="#E8DFD8"
                      strokeWidth="9"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="#6B4423"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={326.7}
                      strokeDashoffset={326.7 * (1 - brewRatioProgress)}
                      className="transition-all duration-300"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-2xl font-extrabold text-[#332B25]">
                      {formatMMSS(elapsedSec)}
                    </span>
                    <span className="text-[10px] font-semibold text-[#8F857D]">
                      Target {formatMMSS(currentRecipe.durationSec)}
                    </span>
                    <span className="mt-0.5 px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold">
                      {liveWaterPoured}g / {targetWaterScaled}g
                    </span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2.5 mt-2">
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => {
                      if (!interactive) return;
                      setTimerRunning(false);
                      setElapsedSec(0);
                    }}
                    className="w-9 h-9 rounded-full bg-white border border-[#E8DFD8] flex items-center justify-center text-[#6B4423] cursor-pointer"
                    aria-label="Reset timer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() =>
                      interactive && setTimerRunning((prev) => !prev)
                    }
                    className="px-5 py-2 rounded-full bg-[#6B4423] text-white text-xs font-bold flex items-center gap-1.5 shadow cursor-pointer"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Start Pour</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() =>
                      interactive &&
                      setElapsedSec((prev) =>
                        Math.min(currentRecipe.durationSec, prev + 10)
                      )
                    }
                    className="px-3 h-9 rounded-full bg-white border border-[#E8DFD8] text-[11px] font-bold text-[#6B4423] cursor-pointer"
                  >
                    +10s
                  </button>
                </div>
              </div>

              {/* Dynamic Ratio Pill */}
              <div className="rounded-xl bg-white border border-[#E8DFD8] p-2.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#6B4423]">
                  Rasio Dosis ({currentRecipe.dose}g kopi)
                </span>
                <div className="flex gap-1">
                  {[15, 16, 17].map((r) => (
                    <button
                      key={r}
                      type="button"
                      disabled={!interactive}
                      onClick={() => interactive && setRatio(r)}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        ratio === r
                          ? "bg-[#ECA400] text-[#332B25]"
                          : "bg-[#F9F6F0] text-[#8F857D]"
                      }`}
                    >
                      1:{r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pour Steps */}
              <div className="space-y-2">
                {currentRecipe.steps.map((step, i) => {
                  const prevEnd = i === 0 ? 0 : currentRecipe.steps[i - 1].endSec;
                  const isActive =
                    elapsedSec >= prevEnd && elapsedSec < step.endSec;
                  const isDone = elapsedSec >= step.endSec;
                  return (
                    <div
                      key={step.label}
                      className={`rounded-xl p-2.5 border transition-colors ${
                        isActive
                          ? "bg-[#6B4423] border-[#6B4423] text-white"
                          : isDone
                          ? "bg-[#E8F5E9] border-[#C8E6C9] text-[#2E7D32]"
                          : "bg-white border-[#E8DFD8] text-[#332B25]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{step.label}</span>
                        <span>
                          {step.targetG}g · {formatMMSS(step.endSec)}
                        </span>
                      </div>
                      <div
                        className={`text-[10px] mt-0.5 ${
                          isActive ? "text-white/85" : "text-[#8F857D]"
                        }`}
                      >
                        {step.tip}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {screenId === "toolkit" && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#332B25]">
                  Barista Toolkit &amp; POS
                </h2>
                <span className="text-[10px] font-bold text-[#ECA400] bg-[#332B25] px-2 py-0.5 rounded-full">
                  LAB + EDGE
                </span>
              </div>

              {/* Inner Tool Switcher */}
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white border border-[#E8DFD8]">
                {[
                  { id: "doctor", label: "Brew Doctor" },
                  { id: "grinder", label: "Grinder" },
                  { id: "pos", label: "Cafe POS" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && setToolkitMode(m.id)}
                    className={`py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      toolkitMode === m.id
                        ? "bg-[#6B4423] text-white"
                        : "text-[#8F857D]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {toolkitMode === "doctor" && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-white border border-[#E8DFD8] p-3 space-y-2">
                    <div className="text-xs font-bold text-[#332B25]">
                      Diagnosa Rasa Cangkir Anda:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: "sweet", label: "Sweet Spot!" },
                        { id: "sour", label: "Terlalu Asam" },
                        { id: "bitter", label: "Terlalu Pahit" },
                        { id: "watery", label: "Encer" },
                      ].map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          disabled={!interactive}
                          onClick={() => interactive && setSelectedSymptom(s.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                            selectedSymptom === s.id
                              ? "bg-[#ECA400] border-[#ECA400] text-[#332B25] font-bold"
                              : "bg-[#F9F6F0] border-[#E8DFD8] text-[#6B4423]"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#6B4423] text-white p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#ECA400]">
                        {diag.label}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/15 font-mono">
                        {diag.targetEy}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/85 leading-relaxed">
                      {diag.cause}
                    </p>
                    <div className="rounded-xl bg-black/25 p-2.5 text-[11px] font-semibold text-[#FFF8E1]">
                      Rekomendasi Barista AI: {diag.fix}
                    </div>
                  </div>
                </div>
              )}

              {toolkitMode === "grinder" && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-white border border-[#E8DFD8] p-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">
                        Ukuran Partikel Target
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#FFF3D6] text-[#6B4423] font-mono text-xs font-bold">
                        {micronSetting} µm
                      </span>
                    </div>
                    <input
                      type="range"
                      min="300"
                      max="1100"
                      step="20"
                      disabled={!interactive}
                      value={micronSetting}
                      onChange={(e) => setMicronSetting(Number(e.target.value))}
                      className="w-full accent-[#6B4423]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { name: "Comandante C40", val: `${Math.round(micronSetting / 30)} Klik` },
                        { name: "Timemore C3", val: `${Math.round(micronSetting / 38)} Klik` },
                        { name: "1Zpresso K-Ultra", val: `${(micronSetting / 100).toFixed(1)}` },
                        { name: "Fellow Ode G2", val: `Dial ${(micronSetting / 135).toFixed(1)}` },
                      ].map((g) => (
                        <div
                          key={g.name}
                          className="rounded-xl bg-[#F9F6F0] border border-[#E8DFD8] p-2.5"
                        >
                          <div className="text-[10px] text-[#8F857D] font-semibold">
                            {g.name}
                          </div>
                          <div className="text-sm font-extrabold text-[#6B4423]">
                            {g.val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {toolkitMode === "pos" && (
                <div className="space-y-2.5">
                  <div className="space-y-1.5">
                    {POS_MENU.map((item) => {
                      const qty = posCart[item.id] || 0;
                      return (
                        <div
                          key={item.id}
                          className="rounded-xl bg-white border border-[#E8DFD8] p-2.5 flex items-center justify-between"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#332B25]">
                              {item.name}
                            </div>
                            <div className="text-[10px] text-[#8F857D]">
                              Rp {item.price.toLocaleString("id-ID")}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#6B4423]">
                              x{qty}
                            </span>
                            <button
                              type="button"
                              disabled={!interactive}
                              onClick={() => {
                                if (!interactive) return;
                                setPosCart((prev) => ({
                                  ...prev,
                                  [item.id]: (prev[item.id] || 0) + 1,
                                }));
                              }}
                              className="w-7 h-7 rounded-lg bg-[#6B4423] text-white flex items-center justify-center cursor-pointer"
                              aria-label={`Tambah ${item.name}`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-[#332B25] text-white p-3 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-white/70">Total Order Cafe</div>
                      <div className="font-mono text-sm font-bold text-[#ECA400]">
                        Rp {posTotal.toLocaleString("id-ID")}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!interactive}
                      onClick={() => interactive && setShowReceipt((v) => !v)}
                      className="px-3 py-1.5 rounded-lg bg-[#ECA400] text-[#332B25] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{showReceipt ? "Tutup Struk" : "Cetak 58mm"}</span>
                    </button>
                  </div>

                  {showReceipt && (
                    <div className="rounded-xl bg-white border border-dashed border-[#6B4423] p-3 font-mono text-[10px] text-[#332B25] space-y-1">
                      <div className="text-center font-bold">
                        CAFFEE LABS ROASTERY · QRIS OK
                      </div>
                      <div className="border-b border-dashed border-[#8F857D] pb-1" />
                      {POS_MENU.filter((m) => (posCart[m.id] || 0) > 0).map((m) => (
                        <div key={m.id} className="flex justify-between">
                          <span>
                            {posCart[m.id]}x {m.name}
                          </span>
                          <span>
                            Rp {(posCart[m.id] * m.price).toLocaleString("id-ID")}
                          </span>
                        </div>
                      ))}
                      <div className="border-t border-dashed border-[#8F857D] pt-1 flex justify-between font-bold">
                        <span>TOTAL</span>
                        <span>Rp {posTotal.toLocaleString("id-ID")}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {screenId === "profile" && (
            <>
              <div className="rounded-2xl bg-white border border-[#E8DFD8] p-4 flex items-center gap-3 shadow-xs">
                <img
                  src="/rusdi-photo.webp"
                  alt="Rusdi"
                  className="w-14 h-14 rounded-full object-cover object-top bg-[#F4EFE6] border-2 border-[#ECA400]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-[#332B25]">
                      Rusdi Pratama
                    </span>
                    <Award className="w-4 h-4 text-[#ECA400]" />
                  </div>
                  <div className="text-[11px] text-[#8F857D]">
                    Master Brewer · Q-Grader Track
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-[#F4EFE6] overflow-hidden">
                    <div className="h-full w-[78%] rounded-full bg-[#6B4423]" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Sesi Seduh", val: brewCount },
                  { label: "Sweet Spot", val: "94%" },
                  { label: "Resep Saved", val: "38" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-white border border-[#E8DFD8] p-2.5 text-center"
                  >
                    <div className="text-base font-extrabold text-[#6B4423]">
                      {stat.val}
                    </div>
                    <div className="text-[10px] text-[#8F857D] font-semibold">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-[#332B25]">
                  Jurnal Seduh Terbaru
                </div>
                {BEANS.slice(0, 3).map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl bg-white border border-[#E8DFD8] p-2.5 flex items-center gap-2.5"
                  >
                    <img
                      src={b.img}
                      alt={b.name}
                      className="w-10 h-10 rounded-lg object-cover bg-[#F4EFE6]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-[#332B25] truncate">
                        {b.name}
                      </div>
                      <div className="text-[10px] text-[#8F857D] truncate">
                        {b.notes}
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold">
                      9.2/10
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {renderBottomBar(screenId, interactive)}
      </div>
    );
  };

  const tabs = [
    { id: "home", label: "Home" },
    { id: "recipes", label: "Resep Juara" },
    { id: "brew", label: "Live Brew Timer" },
    { id: "toolkit", label: "Brew Doctor & POS" },
    { id: "profile", label: "Profil Barista" },
  ];

  const diag = BREW_DIAGNOSIS[selectedSymptom] || BREW_DIAGNOSIS.sweet;

  return (
    <MobileDemoStudio
      title="Coffee Labs Mobile"
      subtitle="Ekosistem kopi specialty mobile (Flutter 60–120 FPS + Rust Axum): 500+ resep WBC/WBrC, Live Guided Timer, Brew Doctor AI, Grinder Converter & Thermal Cafe POS."
      badgeText="FLUTTER + RUST AXUM · MOBILE APP"
      projectSlug="caffee-labs-ecosystem"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      statusBarDark
      homeIndicatorDark
      phoneBg="#F9F6F0"
      captureBackdrop="radial-gradient(circle at 22% 24%, rgba(236,164,0,0.22), transparent 52%), radial-gradient(circle at 78% 78%, rgba(107,68,35,0.28), transparent 54%), #0A0807"
      captureHighlights={[
        { value: "500+", label: "Resep Juara WBC / WBrC" },
        { value: "18 Metode", label: "V60 · Origami · Espresso" },
        { value: "Brew AI", label: "Diagnosa EY% & Grinder" },
        { value: "Cafe POS", label: "Kasir + Thermal 58mm" },
      ]}
      renderScreen={(tabId, interactive) => renderMobileScreen(tabId, interactive)}
      inspectorContent={
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#090A0F] border border-white/10 p-3">
              <div className="font-mono text-xs text-[#B4B9C7]">Active Screen</div>
              <div className="mt-1 font-display text-sm font-bold text-[#F59E0B] uppercase">
                {activeTab}
              </div>
            </div>
            <div className="rounded-xl bg-[#090A0F] border border-white/10 p-3">
              <div className="font-mono text-xs text-[#B4B9C7]">Live Timer</div>
              <div className="mt-1 font-mono text-sm font-bold text-[#10B981]">
                {formatMMSS(elapsedSec)} ({currentRecipe.dose}g · 1:{ratio})
              </div>
            </div>
            <div className="rounded-xl bg-[#090A0F] border border-white/10 p-3">
              <div className="font-mono text-xs text-[#B4B9C7]">Brew Doctor</div>
              <div className="mt-1 text-xs font-semibold text-[#F4F4F6] truncate">
                {diag.targetEy}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-xs text-[#B4B9C7] uppercase tracking-wider">
              Skenario Uji Cepat di Simulator HP:
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("brew");
                  setTimerRunning(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#F59E0B] text-[#090A0F] text-xs font-semibold cursor-pointer"
              >
                ▶ Jalankan Timer Seduh
              </button>
              <button
                type="button"
                onClick={() => {
                  setToolkitMode("doctor");
                  setSelectedSymptom("sour");
                  setActiveTab("toolkit");
                }}
                className="px-3 py-1.5 rounded-lg bg-[#181B26] border border-white/15 hover:border-amber-400/50 text-xs text-[#F4F4F6] cursor-pointer"
              >
                Coba Diagnosa Copy Asam
              </button>
              <button
                type="button"
                onClick={() => {
                  setToolkitMode("pos");
                  setShowReceipt(true);
                  setActiveTab("toolkit");
                }}
                className="px-3 py-1.5 rounded-lg bg-[#181B26] border border-white/15 hover:border-amber-400/50 text-xs text-[#F4F4F6] cursor-pointer"
              >
                Preview Struk Thermal POS
              </button>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default CaffeLabsMobileDemo;
