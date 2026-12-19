import React, { useState, useEffect, useMemo } from "react";
import {
  Home,
  Target,
  CheckCircle2,
  MessageSquare,
  Wallet,
  Crown,
  Plus,
  Send,
  Play,
  Pause,
  RotateCcw,
  ArrowUpRight,
  ArrowDownLeft,
  Flame,
  Sparkles,
  Check,
} from "lucide-react";
import MobileDemoStudio from "../mobile/MobileDemoStudio";

const TIERS = [
  { level: 1, name: "Seedling", color: "#8D5A3F", expReq: 0 },
  { level: 2, name: "Apprentice", color: "#94A3B8", expReq: 500 },
  { level: 3, name: "Builder", color: "#F59E0B", expReq: 1200 },
  { level: 4, name: "Craftsman", color: "#38BDF8", expReq: 2000 },
  { level: 5, name: "Strategist", color: "#A855F7", expReq: 2900 },
  { level: 6, name: "Frost Sage", color: "#60A5FA", expReq: 3800 },
  { level: 7, name: "Master", color: "#F97316", expReq: 4600 },
  { level: 8, name: "Architect", color: "#6366F1", expReq: 5500 },
  { level: 9, name: "Ice Crown", color: "#3B82F6", expReq: 6800 },
  { level: 10, name: "Apex Master", color: "#EAB308", expReq: 8200 },
];

const INITIAL_HABITS = [
  { id: "h1", title: "Drink Water 2.5L", cat: "Morning", streak: 18, done: true },
  { id: "h2", title: "Cardio & Mobility 30m", cat: "Health", streak: 12, done: true },
  { id: "h3", title: "System Design Reading", cat: "Study", streak: 9, done: false },
  { id: "h4", title: "Zero-Distraction Deep Work", cat: "Morning", streak: 15, done: false },
];

const INITIAL_TASKS = [
  { id: "t1", title: "Refactor Axum WebSocket heartbeat", sub: "Backend Rust", priority: "High", done: true },
  { id: "t2", title: "Sync SQFlite offline transaction queue", sub: "Mobile Flutter", priority: "High", done: false },
  { id: "t3", title: "Calibrate RFW dynamic theme JSON", sub: "Design System", priority: "Medium", done: false },
];

const INITIAL_MONEY = [
  { id: "m1", title: "Enterprise Client Milestone", cat: "Salary", amount: 8500000, isExpense: false, time: "Hari Ini" },
  { id: "m2", title: "SaaS Cloud Infrastructure", cat: "Infra", amount: 420000, isExpense: true, time: "Kemarin" },
  { id: "m3", title: "Specialty V60 Beans Supply", cat: "Food", amount: 185000, isExpense: true, time: "Kemarin" },
  { id: "m4", title: "Supernova Studio Retainer", cat: "Salary", amount: 6500000, isExpense: false, time: "2 Hari Lalu" },
];

const INITIAL_CHAT = [
  { id: "c1", sender: "Dimas (Flutter)", text: "WebSocket chat latency tembus 14ms dari Tokio hub!", me: false, time: "09:32" },
  { id: "c2", sender: "Clara (UI)", text: "Claymorphism card + Tier 7 border udah masuk PR ya.", me: false, time: "09:36" },
  { id: "c3", sender: "Rusdi", text: "Mantap! Lanjut uji sinkronisasi SQFlite <-> PostgreSQL.", me: true, time: "09:40" },
];

const formatIDR = (val) =>
  `Rp ${Math.abs(Math.round(val)).toLocaleString("id-ID")}`;

const GrowthMobileDemo = () => {
  const queryTab =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("tab")
      : null;

  const [activeTab, setActiveTab] = useState(
    ["home", "habits", "tasks", "chat", "money", "tiers"].includes(queryTab)
      ? queryTab
      : "home"
  );
  const [equippedTier, setEquippedTier] = useState(7);
  const [exp, setExp] = useState(4920);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const [habitFilter, setHabitFilter] = useState("All");
  const [newHabitTitle, setNewHabitTitle] = useState("");
  const [showHabitInput, setShowHabitInput] = useState(false);

  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const [transactions, setTransactions] = useState(INITIAL_MONEY);
  const [showMoneyForm, setShowMoneyForm] = useState(false);
  const [txTitle, setTxTitle] = useState("");
  const [txAmount, setTxAmount] = useState("");
  const [txIsExpense, setTxIsExpense] = useState(true);

  const [messages, setMessages] = useState(INITIAL_CHAT);
  const [chatDraft, setChatDraft] = useState("");

  // Mini Pomodoro timer
  const [focusSec, setFocusSec] = useState(24 * 60 + 10);
  const [focusRunning, setFocusRunning] = useState(false);

  useEffect(() => {
    if (!focusRunning) return undefined;
    const id = setInterval(() => {
      setFocusSec((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [focusRunning]);

  const currentTierObj =
    TIERS.find((t) => t.level === equippedTier) || TIERS[6];

  const totalIncome = useMemo(
    () => transactions.filter((t) => !t.isExpense).reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const totalExpense = useMemo(
    () => transactions.filter((t) => t.isExpense).reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const balance = totalIncome - totalExpense;

  const doneHabits = habits.filter((h) => h.done).length;
  const doneTasks = tasks.filter((t) => t.done).length;

  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const nextDone = !h.done;
        setExp((e) => Math.max(0, e + (nextDone ? 45 : -45)));
        return {
          ...h,
          done: nextDone,
          streak: nextDone ? h.streak + 1 : Math.max(0, h.streak - 1),
        };
      })
    );
  };

  const addHabit = (e) => {
    e.preventDefault();
    if (!newHabitTitle.trim()) return;
    setHabits((prev) => [
      {
        id: `h-${Date.now()}`,
        title: newHabitTitle.trim(),
        cat: "Morning",
        streak: 1,
        done: false,
      },
      ...prev,
    ]);
    setNewHabitTitle("");
    setShowHabitInput(false);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextDone = !t.done;
        setExp((e) => Math.max(0, e + (nextDone ? 30 : -30)));
        return { ...t, done: nextDone };
      })
    );
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks((prev) => [
      {
        id: `t-${Date.now()}`,
        title: newTaskTitle.trim(),
        sub: "Personal Sprint",
        priority: "Medium",
        done: false,
      },
      ...prev,
    ]);
    setNewTaskTitle("");
  };

  const addTransaction = (e) => {
    e.preventDefault();
    const numeric = Number(txAmount);
    if (!txTitle.trim() || !numeric || numeric <= 0) return;
    setTransactions((prev) => [
      {
        id: `m-${Date.now()}`,
        title: txTitle.trim(),
        cat: txIsExpense ? "General" : "Salary",
        amount: numeric,
        isExpense: txIsExpense,
        time: "Baru Saja",
      },
      ...prev,
    ]);
    setTxTitle("");
    setTxAmount("");
    setShowMoneyForm(false);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatDraft.trim()) return;
    const text = chatDraft.trim();
    setMessages((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, sender: "Rusdi", text, me: true, time: "Sekarang" },
    ]);
    setChatDraft("");
  };

  const renderBottomBar = (currentScreenId, interactive) => (
    <div className="shrink-0 bg-white/75 backdrop-blur-md border-t border-white rounded-t-[24px] px-1.5 pt-2 pb-4 flex items-center justify-around shadow-[0_-8px_24px_rgba(30,41,59,0.06)] z-20">
      {[
        { id: "home", icon: Home, label: "Home" },
        { id: "habits", icon: Target, label: "Habits" },
        { id: "tasks", icon: CheckCircle2, label: "Tasks" },
        { id: "chat", icon: MessageSquare, label: "Chat" },
        { id: "money", icon: Wallet, label: "Money" },
        { id: "tiers", icon: Crown, label: "Tiers" },
      ].map((item) => {
        const Icon = item.icon;
        const active = currentScreenId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && setActiveTab(item.id)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all cursor-pointer ${
              active
                ? "text-[#2563EB] bg-[#3B82F6]/12 font-bold"
                : "text-[#64748B]"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[9.5px]">{item.label}</span>
          </button>
        );
      })}
    </div>
  );

  const renderMobileScreen = (screenId, interactive = true) => {
    const dashboardCards = [
      {
        title: "To Do List",
        gradient: "from-[#1E3A8A] to-[#2563EB]",
        target: "tasks",
        sub: `${doneTasks}/${tasks.length} selesai hari ini`,
        rows: tasks.slice(0, 2).map((t) => `${t.done ? "✓" : "○"} ${t.title}`),
      },
      {
        title: "Tracking Habits",
        gradient: "from-[#EA580C] to-[#FB923C]",
        target: "habits",
        sub: `${doneHabits}/${habits.length} habit aktif`,
        rows: habits.slice(0, 2).map((h) => `${h.streak}d streak · ${h.title}`),
      },
      {
        title: "Money Wallet",
        gradient: "from-[#0284C7] to-[#38BDF8]",
        target: "money",
        sub: `Balance ${formatIDR(balance)}`,
        rows: [`↑ Income ${formatIDR(totalIncome)}`, `↓ Expense ${formatIDR(totalExpense)}`],
      },
    ];
    const activeCard = dashboardCards[carouselIdx % dashboardCards.length];

    const filteredHabits =
      habitFilter === "All"
        ? habits
        : habits.filter((h) => h.cat === habitFilter);

    const mins = Math.floor(focusSec / 60).toString().padStart(2, "0");
    const secs = (focusSec % 60).toString().padStart(2, "0");

    return (
      <div
        className="flex-1 min-h-0 flex flex-col text-[#1E293B]"
        style={{
          background:
            "linear-gradient(145deg, #FFF0E5 0%, #F3E7FC 52%, #EAF4FF 100%)",
        }}
      >
        <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-2 pb-4 space-y-3.5">
          {screenId === "home" && (
            <>
              {/* Profile Header with Live Tier Border Overlay (matches home_page.dart!) */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="text-lg font-black text-[#1E293B] leading-tight">
                    Hello, Rusdi!
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded-lg text-[10px] font-extrabold text-[#1E293B]"
                      style={{ backgroundColor: `${currentTierObj.color}28` }}
                    >
                      Tier {currentTierObj.level}: {currentTierObj.name}
                    </span>
                    <span className="text-[10px] font-bold text-[#2563EB]">
                      {exp} XP
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.round((exp / 8500) * 100))}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => interactive && setActiveTab("tiers")}
                  className="relative w-16 h-16 flex items-center justify-center shrink-0 cursor-pointer"
                  title="Ganti Bingkai Tier"
                >
                  <img
                    src="/rusdi-photo.webp"
                    alt="Rusdi"
                    className="w-11 h-11 rounded-full object-cover object-top bg-white"
                  />
                  <img
                    src={`/demos/growth/tiers/tier${equippedTier}.webp`}
                    alt={`Tier ${equippedTier}`}
                    className="pointer-events-none absolute inset-0 w-16 h-16 object-contain"
                  />
                </button>
              </div>

              {/* Swipeable Clay/Neumorphic Dashboard Card */}
              <div className="space-y-2">
                <div
                  className={`rounded-[24px] bg-gradient-to-br ${activeCard.gradient} text-white p-4 shadow-[0_14px_30px_rgba(37,99,235,0.24)] space-y-2.5`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-black">{activeCard.title}</div>
                      <div className="text-[11px] text-white/85 font-semibold">
                        {activeCard.sub}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!interactive}
                      onClick={() => interactive && setActiveTab(activeCard.target)}
                      className="px-2.5 py-1 rounded-full bg-white/20 text-[10px] font-bold cursor-pointer"
                    >
                      Buka
                    </button>
                  </div>
                  <div className="space-y-1.5 pt-1">
                    {activeCard.rows.map((r) => (
                      <div
                        key={r}
                        className="px-3 py-1.5 rounded-xl bg-white/15 text-[11px] font-semibold truncate"
                      >
                        {r}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Carousel Dots */}
                <div className="flex justify-center gap-1.5">
                  {dashboardCards.map((c, idx) => (
                    <button
                      key={c.title}
                      type="button"
                      disabled={!interactive}
                      onClick={() => interactive && setCarouselIdx(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === carouselIdx ? "w-5 bg-[#3B82F6]" : "w-1.5 bg-[#94A3B8]/50"
                      }`}
                      aria-label={`Slide ${c.title}`}
                    />
                  ))}
                </div>
              </div>

              {/* Quick Access Clay Pills */}
              <div className="space-y-1.5">
                <div className="text-xs font-extrabold text-[#1E293B]">
                  Quick Access Modules
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: "Habits", color: "#FF7A51", bg: "#FFE4D9", tab: "habits" },
                    { label: "To-Do", color: "#22C55E", bg: "#DCFCE7", tab: "tasks" },
                    { label: "Money", color: "#3B82F6", bg: "#DBEAFE", tab: "money" },
                    { label: "Chat", color: "#9333EA", bg: "#F3E8FF", tab: "chat" },
                  ].map((q) => (
                    <button
                      key={q.label}
                      type="button"
                      disabled={!interactive}
                      onClick={() => interactive && setActiveTab(q.tab)}
                      className="rounded-2xl bg-white/85 p-2.5 flex flex-col items-center gap-1 shadow-[4px_4px_10px_rgba(148,163,184,0.18)] cursor-pointer"
                    >
                      <div
                        className="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black"
                        style={{ backgroundColor: q.bg, color: q.color }}
                      >
                        {q.label[0]}
                      </div>
                      <span className="text-[10px] font-bold text-[#1E293B]">
                        {q.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Focus Pomodoro Clay Card */}
              <div className="rounded-[22px] bg-white/85 p-3.5 shadow-[6px_6px_14px_rgba(148,163,184,0.2)] flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#64748B]">
                    POMODORO FOCUS
                  </div>
                  <div className="font-mono text-xl font-black text-[#1E293B]">
                    {mins}:{secs}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && setFocusRunning((v) => !v)}
                    className="px-3 py-1.5 rounded-xl bg-[#3B82F6] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    {focusRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>{focusRunning ? "Pause" : "Focus"}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => {
                      if (!interactive) return;
                      setFocusRunning(false);
                      setFocusSec(25 * 60);
                    }}
                    className="p-1.5 rounded-xl bg-[#F1F5F9] text-[#64748B] cursor-pointer"
                    aria-label="Reset Pomodoro"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}

          {screenId === "habits" && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-[#1E293B]">
                  Habit Tracker
                </h2>
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => interactive && setShowHabitInput((v) => !v)}
                  className="px-2.5 py-1 rounded-xl bg-[#3B82F6] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Habit</span>
                </button>
              </div>

              {/* 7-Day Strip */}
              <div className="grid grid-cols-7 gap-1 p-2 rounded-2xl bg-white/85 text-center text-[10px] font-bold shadow-xs">
                {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d, i) => (
                  <div
                    key={d}
                    className={`py-1.5 rounded-xl ${
                      i === 5
                        ? "bg-[#3B82F6] text-white shadow"
                        : "text-[#64748B]"
                    }`}
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Category Filter */}
              <div className="flex gap-1.5 overflow-x-auto">
                {["All", "Morning", "Health", "Study"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && setHabitFilter(c)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer ${
                      habitFilter === c
                        ? "bg-[#1E293B] text-white"
                        : "bg-white/80 text-[#64748B]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {showHabitInput && (
                <form onSubmit={addHabit} className="flex gap-1.5">
                  <input
                    type="text"
                    value={newHabitTitle}
                    onChange={(e) => setNewHabitTitle(e.target.value)}
                    placeholder="Nama habit baru..."
                    className="flex-1 px-3 py-1.5 rounded-xl bg-white text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-[#22C55E] text-white text-xs font-bold"
                  >
                    Save
                  </button>
                </form>
              )}

              <div className="space-y-2.5">
                {filteredHabits.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && toggleHabit(h.id)}
                    className="w-full text-left p-3 rounded-[20px] bg-white/90 shadow-[5px_5px_12px_rgba(148,163,184,0.16)] flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-extrabold text-[#1E293B]">
                        {h.title}
                      </div>
                      <div className="text-[10px] font-bold text-[#F59E0B] flex items-center gap-1 mt-0.5">
                        <Flame className="w-3 h-3" />
                        <span>
                          {h.streak} day streak · {h.cat}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center font-black transition-colors ${
                        h.done
                          ? "bg-[#22C55E] text-white"
                          : "bg-[#E2E8F0] text-[#64748B]"
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

          {screenId === "tasks" && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-[#1E293B]">
                  To-Do &amp; Sprint Tasks
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-extrabold text-[#3B82F6]">
                  {doneTasks}/{tasks.length} Done
                </span>
              </div>

              {interactive && (
                <form onSubmit={addTask} className="flex gap-1.5">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Tambah tugas cepat..."
                    className="flex-1 px-3 py-2 rounded-xl bg-white/90 text-xs focus:outline-none shadow-xs"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 rounded-xl bg-[#3B82F6] text-white text-xs font-bold cursor-pointer"
                  >
                    + Add
                  </button>
                </form>
              )}

              <div className="space-y-2.5">
                {tasks.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && toggleTask(t.id)}
                    className="w-full text-left p-3 rounded-[20px] bg-white/90 shadow-[5px_5px_12px_rgba(148,163,184,0.16)] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-xs font-extrabold truncate ${
                          t.done ? "line-through text-[#94A3B8]" : "text-[#1E293B]"
                        }`}
                      >
                        {t.title}
                      </div>
                      <div className="text-[10px] text-[#64748B] font-semibold mt-0.5">
                        {t.sub} · {t.priority}
                      </div>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                        t.done
                          ? "bg-[#3B82F6] text-white"
                          : "border-2 border-[#CBD5E1]"
                      }`}
                    >
                      {t.done && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

          {screenId === "chat" && (
            <>
              <div className="rounded-2xl bg-white/85 p-3 flex items-center justify-between shadow-xs">
                <div>
                  <div className="text-xs font-black text-[#1E293B]">
                    # Supernova Dev Squad
                  </div>
                  <div className="text-[10px] font-bold text-[#22C55E]">
                    ● 18 online · Rust Axum WebSocket
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#DBEAFE] text-[#2563EB] text-[10px] font-bold">
                  14ms WS
                </span>
              </div>

              <div className="space-y-2">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${
                      m.me ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-3 py-2 text-xs shadow-xs ${
                        m.me
                          ? "bg-[#3B82F6] text-white rounded-br-xs"
                          : "bg-white/90 text-[#1E293B] rounded-bl-xs"
                      }`}
                    >
                      {!m.me && (
                        <div className="text-[9.5px] font-extrabold text-[#2563EB] mb-0.5">
                          {m.sender}
                        </div>
                      )}
                      <div>{m.text}</div>
                    </div>
                    <span className="text-[9px] text-[#64748B] mt-0.5 px-1">
                      {m.time}
                    </span>
                  </div>
                ))}
              </div>

              {interactive && (
                <form onSubmit={sendMessage} className="flex gap-1.5 pt-1">
                  <input
                    type="text"
                    value={chatDraft}
                    onChange={(e) => setChatDraft(e.target.value)}
                    placeholder="Kirim pesan squad..."
                    className="flex-1 px-3 py-2 rounded-xl bg-white/90 text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-xl bg-[#3B82F6] text-white cursor-pointer"
                    aria-label="Kirim"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </>
          )}

          {screenId === "money" && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-[#1E293B]">
                  Money &amp; Cashflow
                </h2>
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => interactive && setShowMoneyForm((v) => !v)}
                  className="px-2.5 py-1 rounded-xl bg-[#3B82F6] text-white text-[11px] font-bold cursor-pointer"
                >
                  + Catat
                </button>
              </div>

              <div className="rounded-[24px] bg-gradient-to-br from-[#2563EB] to-[#3B82F6] text-white p-4 shadow-lg">
                <div className="text-[10px] font-bold opacity-80">
                  TOTAL BALANCE (IDR)
                </div>
                <div className="font-mono text-2xl font-black mt-0.5">
                  {formatIDR(balance)}
                </div>
                <div className="flex justify-between text-[10px] font-bold mt-3 pt-2 border-t border-white/20">
                  <span className="flex items-center gap-1 text-[#BBF7D0]">
                    <ArrowDownLeft className="w-3 h-3" /> {formatIDR(totalIncome)}
                  </span>
                  <span className="flex items-center gap-1 text-[#FECACA]">
                    <ArrowUpRight className="w-3 h-3" /> {formatIDR(totalExpense)}
                  </span>
                </div>
              </div>

              {showMoneyForm && (
                <form
                  onSubmit={addTransaction}
                  className="rounded-2xl bg-white p-3 space-y-2 shadow-sm"
                >
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTxIsExpense(true)}
                      className={`py-1 rounded-lg text-[10px] font-bold ${
                        txIsExpense ? "bg-[#EF4444] text-white" : "bg-[#F1F5F9]"
                      }`}
                    >
                      Expense
                    </button>
                    <button
                      type="button"
                      onClick={() => setTxIsExpense(false)}
                      className={`py-1 rounded-lg text-[10px] font-bold ${
                        !txIsExpense ? "bg-[#22C55E] text-white" : "bg-[#F1F5F9]"
                      }`}
                    >
                      Income
                    </button>
                  </div>
                  <input
                    type="text"
                    value={txTitle}
                    onChange={(e) => setTxTitle(e.target.value)}
                    placeholder="Keterangan transaksi..."
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] text-xs"
                  />
                  <input
                    type="number"
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    placeholder="Nominal (mis. 150000)"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full py-1.5 rounded-lg bg-[#3B82F6] text-white text-xs font-bold"
                  >
                    Simpan Transaksi
                  </button>
                </form>
              )}

              <div className="space-y-2">
                {transactions.slice(0, 4).map((tx) => (
                  <div
                    key={tx.id}
                    className="p-3 rounded-2xl bg-white/90 flex items-center justify-between shadow-xs"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#1E293B] truncate">
                        {tx.title}
                      </div>
                      <div className="text-[10px] text-[#64748B]">
                        {tx.cat} · {tx.time}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs font-black shrink-0 ${
                        tx.isExpense ? "text-[#EF4444]" : "text-[#22C55E]"
                      }`}
                    >
                      {tx.isExpense ? "-" : "+"}
                      {formatIDR(tx.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {screenId === "tiers" && (
            <>
              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/85 text-[10px] font-extrabold text-[#2563EB]">
                  <Sparkles className="w-3 h-3" />
                  <span>10 PROGRESSION TIERS</span>
                </div>
                <h2 className="text-base font-black text-[#1E293B]">
                  Pilih Bingkai Profil Aktif
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {TIERS.map((tier) => {
                  const active = tier.level === equippedTier;
                  return (
                    <button
                      key={tier.level}
                      type="button"
                      disabled={!interactive}
                      onClick={() => interactive && setEquippedTier(tier.level)}
                      className={`p-2.5 rounded-2xl bg-white/90 flex flex-col items-center gap-1 border-2 transition-all cursor-pointer ${
                        active
                          ? "border-[#3B82F6] shadow-md"
                          : "border-transparent"
                      }`}
                    >
                      <div className="relative w-12 h-12 flex items-center justify-center">
                        <img
                          src="/rusdi-photo.webp"
                          alt="Preview"
                          className="w-8 h-8 rounded-full object-cover object-top"
                        />
                        <img
                          src={`/demos/growth/tiers/tier${tier.level}.webp`}
                          alt={tier.name}
                          className="absolute inset-0 w-12 h-12 object-contain"
                        />
                      </div>
                      <div className="text-[11px] font-black text-[#1E293B]">
                        Tier {tier.level} · {tier.name}
                      </div>
                      <div className="text-[9.5px] font-bold text-[#64748B]">
                        {active ? "✓ Terpasang" : `${tier.expReq} XP`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {renderBottomBar(screenId, interactive)}
      </div>
    );
  };

  const tabs = [
    { id: "home", label: "Home & Tiers" },
    { id: "habits", label: "Habits Streak" },
    { id: "tasks", label: "Tasks & Focus" },
    { id: "money", label: "Money IDR" },
    { id: "chat", label: "Squad Chat" },
    { id: "tiers", label: "10 Tier Frames" },
  ];

  return (
    <MobileDemoStudio
      title="Growth Labs Mobile"
      subtitle="Aplikasi produktivitas Claymorphism 15 modul (Flutter + Riverpod + SQFlite) tersinkronisasi real-time ke Rust Axum 0.7 & PostgreSQL."
      badgeText="FLUTTER CLAYMORPHISM + RUST AXUM"
      projectSlug="growth-mobile-productivity"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      statusBarDark
      homeIndicatorDark
      phoneBg="#FFF0E5"
      captureBackdrop="radial-gradient(circle at 24% 22%, rgba(59,130,246,0.20), transparent 52%), radial-gradient(circle at 80% 78%, rgba(168,85,247,0.18), transparent 50%), #090C14"
      captureHighlights={[
        { value: "15 Modul", label: "Habits · Money · Tasks · Chat" },
        { value: "10 Tiers", label: "RPG Gamification Borders" },
        { value: "Dual Sync", label: "SQFlite + PostgreSQL SQLx" },
        { value: "14ms WS", label: "Rust Axum Realtime Engine" },
      ]}
      renderScreen={(tabId, interactive) => renderMobileScreen(tabId, interactive)}
      inspectorContent={
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#090A0F] border border-white/10 p-3">
              <div className="font-mono text-xs text-[#B4B9C7]">Progression</div>
              <div className="mt-1 font-display text-sm font-bold text-[#F59E0B]">
                Tier {equippedTier} · {exp} XP
              </div>
            </div>
            <div className="rounded-xl bg-[#090A0F] border border-white/10 p-3">
              <div className="font-mono text-xs text-[#B4B9C7]">Balance IDR</div>
              <div className="mt-1 font-mono text-sm font-bold text-[#10B981]">
                {formatIDR(balance)}
              </div>
            </div>
            <div className="rounded-xl bg-[#090A0F] border border-white/10 p-3">
              <div className="font-mono text-xs text-[#B4B9C7]">Daily Habits</div>
              <div className="mt-1 text-sm font-bold text-[#F4F4F6]">
                {doneHabits}/{habits.length} Completed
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
                  setEquippedTier(10);
                  setActiveTab("home");
                }}
                className="px-3 py-1.5 rounded-lg bg-[#F59E0B] text-[#090A0F] text-xs font-semibold cursor-pointer"
              >
                Pasang Tier 10 Gold Frame
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("habits")}
                className="px-3 py-1.5 rounded-lg bg-[#181B26] border border-white/15 hover:border-amber-400/50 text-xs text-[#F4F4F6] cursor-pointer"
              >
                Uji Habit Check (+45 XP)
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowMoneyForm(true);
                  setActiveTab("money");
                }}
                className="px-3 py-1.5 rounded-lg bg-[#181B26] border border-white/15 hover:border-amber-400/50 text-xs text-[#F4F4F6] cursor-pointer"
              >
                Tambah Transaksi IDR
              </button>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default GrowthMobileDemo;
