import React from "react";
import { motion } from "framer-motion";
import {
  EASE_EXPO,
  FONT_DISPLAY,
  FONT_MONO,
  FONT_SANS,
  PALETTES,
} from "../tokens/motionTokens";
import {
  ChoreographedCursor,
  FloatingCalloutChip,
  TitaniumPhoneFrame,
} from "../primitives/MotionChrome";
import {
  FloatingRewardBadge,
  useMotionBeats,
} from "../primitives/useMotionBeats";

const C = PALETTES.growth;

const QUICK_MODULES = [
  { letter: "H", label: "Habits", bg: C.orangeSoft, color: C.orange },
  { letter: "T", label: "To-Do", bg: C.greenSoft, color: C.green },
  { letter: "M", label: "Money", bg: C.royalSoft, color: C.royal },
  { letter: "C", label: "Chat", bg: C.purpleSoft, color: C.purple },
];

const CURSOR_TARGETS = [
  { x: 252, y: 204 }, // Beat 0: hovering unchecked To-Do item
  { x: 236, y: 204 }, // Beat 1: clicking To-Do -> check +45 XP!
  { x: 326, y: 326 }, // Beat 2: clicking Pomodoro Focus + habit checks off!
];

const GrowthMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const todoDone = beat >= 1;
  const focusRunning = beat === 2;
  const readingDone = beat === 2;

  const xpValue = beat === 0 ? 4920 : beat === 1 ? 4965 : 4980;
  const xpRatio = beat === 0 ? 0.72 : beat === 1 ? 0.86 : 0.94;
  const todoCount = todoDone ? "2/3 selesai hari ini · +45 XP" : "1/3 selesai hari ini · +30 XP";
  const timerLabel = focusRunning ? "24:09" : "24:10";

  const habits = [
    { title: "Drink Water 2.5L", streak: "18 day streak · Morning", done: true },
    { title: "Mobility 30m", streak: "11 day streak · Health", done: true },
    { title: "Design Reading", streak: readingDone ? "7 day streak · +15 XP" : "6 day streak · Study", done: readingDone },
  ];

  return (
    <g>
      <defs>
        <linearGradient id="growthPastelScreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.bgStart} />
          <stop offset="50%" stopColor={C.bgMid} />
          <stop offset="100%" stopColor={C.bgEnd} />
        </linearGradient>
      </defs>

      {/* Secondary Back Phone (Habit Tracker) */}
      <TitaniumPhoneFrame
        w={186}
        h={342}
        rx={30}
        screenBg="url(#growthPastelScreen)"
        bezelFill={C.bezel}
        bezelStroke={C.bezelStroke}
        statusDark
        clipId="growthBackClip"
        transform="translate(362, 66) rotate(7)"
      >
        <text x={18} y={52} fill={C.textPrimary} fontSize="11" fontFamily={FONT_DISPLAY} fontWeight="700">
          Habit Tracker
        </text>
        <rect x={122} y={40} width={48} height={17} rx={8.5} fill={C.royal} />
        <text x={146} y={51.5} textAnchor="middle" fill="#FFFFFF" fontSize="6.6" fontFamily={FONT_SANS} fontWeight="700">
          + Habit
        </text>

        {/* Weekday Selector */}
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((day, idx) => {
          const dx = 18 + idx * 25.5;
          const active = day === "Jum";
          return (
            <g key={day}>
              <rect
                x={dx}
                y={68}
                width={22}
                height={24}
                rx={8}
                fill={active ? C.royal : "#FFFFFF"}
                fillOpacity={active ? 1 : 0.78}
              />
              <text
                x={dx + 11}
                y={83}
                textAnchor="middle"
                fill={active ? "#FFFFFF" : C.textMuted}
                fontSize="6.6"
                fontFamily={FONT_SANS}
                fontWeight="700"
              >
                {day}
              </text>
            </g>
          );
        })}

        {/* Filter Pills */}
        {["Morning", "Health", "Study"].map((cat, idx) => (
          <g key={cat}>
            <rect x={18 + idx * 48} y={102} width={43} height={16} rx={8} fill="#FFFFFF" />
            <text
              x={39.5 + idx * 48}
              y={112.5}
              textAnchor="middle"
              fill={C.textPrimary}
              fontSize="6.4"
              fontFamily={FONT_SANS}
              fontWeight="600"
            >
              {cat}
            </text>
          </g>
        ))}

        {/* Habit Rows (3rd row interactively checks off on beat 2!) */}
        {habits.map((h, i) => {
          const hy = 130 + i * 50;
          return (
            <g key={h.title}>
              <rect
                x={16}
                y={hy}
                width={154}
                height={42}
                rx={12}
                fill={h.done && i === 2 ? "#F0FDF4" : "#FFFFFF"}
                stroke={h.done && i === 2 ? "#86EFAC" : "transparent"}
                strokeWidth="1"
              />
              <text x={28} y={hy + 18} fill={C.textPrimary} fontSize="8" fontFamily={FONT_SANS} fontWeight="700">
                {h.title}
              </text>
              <text
                x={28}
                y={hy + 31}
                fill={h.done && i === 2 ? "#15803D" : C.orange}
                fontSize="6.4"
                fontFamily={FONT_MONO}
                fontWeight="600"
              >
                {h.streak}
              </text>
              <motion.circle
                cx={152}
                cy={hy + 21}
                r={9.5}
                fill={h.done ? C.green : "#E2E8F0"}
                animate={reduced ? undefined : { scale: h.done && i === 2 ? [1, 1.18, 1] : 1 }}
                transition={{ duration: 0.35, ease: EASE_EXPO }}
                style={{ transformOrigin: `152px ${hy + 21}px` }}
              />
              {h.done && (
                <path
                  d={`M 148 ${hy + 21} L 151 ${hy + 24} L 156 ${hy + 18}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          );
        })}
      </TitaniumPhoneFrame>

      {/* Primary Front Titanium Phone (Interactive Claymorphism Home & Tier 7) */}
      <TitaniumPhoneFrame
        w={216}
        h={396}
        rx={34}
        screenBg="url(#growthPastelScreen)"
        bezelFill={C.bezel}
        accentStroke="#3B82F6"
        statusDark
        clipId="growthFrontClip"
        transform="translate(178, 36) rotate(-3)"
      >
        {/* Greeting + Live Updating XP Counter */}
        <text x={20} y={48} fill={C.textPrimary} fontSize="13.5" fontFamily={FONT_DISPLAY} fontWeight="700">
          Hello, Rusdi!
        </text>
        <rect x={20} y={55} width={96} height={15} rx={7.5} fill={C.orangeSoft} />
        <text x={27} y={65.2} fill="#C2410C" fontSize="6.7" fontFamily={FONT_MONO} fontWeight="700">
          Tier 7: Master
        </text>
        <motion.text
          key={xpValue}
          x={111}
          y={65.2}
          textAnchor="end"
          fill={beat > 0 ? "#15803D" : C.royal}
          fontSize="6.7"
          fontFamily={FONT_MONO}
          fontWeight="700"
          initial={reduced ? undefined : { y: -2, opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {xpValue} XP
        </motion.text>

        {/* Live XP Progress Bar (GPU scaleX only) */}
        <rect x={20} y={76} width={114} height={6} rx={3} fill="#FFFFFF" />
        <motion.rect
          x={20}
          y={76}
          width={114}
          height={6}
          rx={3}
          fill={beat > 0 ? C.green : C.royal}
          initial={false}
          animate={{ scaleX: xpRatio }}
          transition={reduced ? undefined : { duration: 0.55, ease: EASE_EXPO }}
          style={{ transformOrigin: "20px 79px" }}
        />

        {/* Golden Hex Avatar Crest */}
        <g transform="translate(152, 42)">
          <polygon
            points="20,2 36,11 36,29 20,38 4,29 4,11"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="2.4"
          />
          <circle cx={20} cy={20} r={11} fill="#1E293B" />
          <circle cx={20} cy={17} r={4.5} fill="#FDBA74" />
          <path d="M12 27 C12 23, 28 23, 28 27" fill="#3B82F6" />
          <circle cx={20} cy={38} r={4.5} fill="#F59E0B" />
          <text x={20} y={40.5} textAnchor="middle" fill="#090A0F" fontSize="5.5" fontWeight="900">
            7
          </text>
        </g>

        {/* Interactive To Do List Card */}
        <rect x={16} y={96} width={184} height={88} rx={16} fill={C.royal} />
        <text x={28} y={116} fill="#FFFFFF" fontSize="11" fontFamily={FONT_DISPLAY} fontWeight="700">
          To Do List
        </text>
        <text x={28} y={128} fill="#DBEAFE" fontSize="6.9" fontFamily={FONT_SANS}>
          {todoCount}
        </text>
        <rect x={152} y={104} width={36} height={17} rx={8.5} fill="#FFFFFF" fillOpacity="0.22" />
        <text x={170} y={115} textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontFamily={FONT_SANS} fontWeight="700">
          Buka
        </text>

        {/* Task 1 (already completed) */}
        <rect x={26} y={136} width={164} height={19} rx={6} fill="#FFFFFF" fillOpacity="0.16" />
        <circle cx={36} cy={145.5} r={5} fill={C.green} />
        <path d="M33.5 145.5 L35.2 147.2 L38.5 143.8" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        <text x={45} y={148} fill="#FFFFFF" fontSize="6.5" fontFamily={FONT_SANS} fontWeight="600">
          Refactor Axum WebSocket heartbeat
        </text>

        {/* Task 2 (interactively clicked & checked on beat 1!) */}
        <motion.rect
          x={26}
          y={159}
          width={164}
          height={19}
          rx={6}
          fill={todoDone ? "#22C55E" : "#FFFFFF"}
          fillOpacity={todoDone ? 0.34 : 0.14}
          stroke={todoDone ? "#86EFAC" : "transparent"}
          strokeWidth="0.9"
          animate={reduced ? undefined : { scale: todoDone && beat === 1 ? [1, 1.02, 1] : 1 }}
          transition={{ duration: 0.3 }}
          style={{ transformOrigin: "108px 168.5px" }}
        />
        <motion.circle
          cx={36}
          cy={168.5}
          r={5}
          fill={todoDone ? C.green : "transparent"}
          stroke={todoDone ? "#FFFFFF" : "#DBEAFE"}
          strokeWidth="1.2"
        />
        {todoDone && (
          <path d="M33.5 168.5 L35.2 170.2 L38.5 166.8" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        )}
        <text
          x={45}
          y={171}
          fill={todoDone ? "#FFFFFF" : "#DBEAFE"}
          fontSize="6.5"
          fontFamily={FONT_SANS}
          fontWeight={todoDone ? "700" : "500"}
        >
          Sync SQFlite offline queue
        </text>
        {todoDone && (
          <text x={184} y={171} textAnchor="end" fill="#FEF08A" fontSize="6" fontFamily={FONT_MONO} fontWeight="700">
            +45 XP
          </text>
        )}

        {/* Quick Access Modules */}
        <text x={20} y={202} fill={C.textPrimary} fontSize="8" fontFamily={FONT_SANS} fontWeight="700">
          Quick Access Modules
        </text>
        {QUICK_MODULES.map((mod) => {
          const idx = QUICK_MODULES.indexOf(mod);
          const mx = 16 + idx * 47;
          return (
            <g key={mod.label}>
              <rect x={mx} y={210} width={42} height={48} rx={12} fill="#FFFFFF" />
              <circle cx={mx + 21} cy={228} r={10} fill={mod.bg} />
              <text
                x={mx + 21}
                y={231.5}
                textAnchor="middle"
                fill={mod.color}
                fontSize="9"
                fontFamily={FONT_DISPLAY}
                fontWeight="700"
              >
                {mod.letter}
              </text>
              <text
                x={mx + 21}
                y={249}
                textAnchor="middle"
                fill={C.textMuted}
                fontSize="6.4"
                fontFamily={FONT_SANS}
                fontWeight="600"
              >
                {mod.label}
              </text>
            </g>
          );
        })}

        {/* Interactive Pomodoro Focus Card */}
        <rect
          x={16}
          y={270}
          width={184}
          height={46}
          rx={14}
          fill={focusRunning ? "#ECFDF5" : "#FFFFFF"}
          stroke={focusRunning ? "#6EE7B7" : "transparent"}
          strokeWidth="1"
        />
        <text
          x={28}
          y={286}
          fill={focusRunning ? "#047857" : C.textMuted}
          fontSize="6.5"
          fontFamily={FONT_MONO}
          fontWeight="700"
        >
          {focusRunning ? "FOCUS SESSION ACTIVE" : "POMODORO FOCUS"}
        </text>
        <text x={28} y={304} fill={C.textPrimary} fontSize="14.5" fontFamily={FONT_MONO} fontWeight="700">
          {timerLabel}
        </text>
        <rect x={118} y={283} width={54} height={22} rx={11} fill={focusRunning ? C.green : C.royal} />
        <text x={145} y={296.5} textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontFamily={FONT_SANS} fontWeight="700">
          {focusRunning ? "❚❚ Active" : "▶ Focus"}
        </text>
        <circle cx={183} cy={294} r={10} fill="#F1F5F9" />
        <text x={183} y={297} textAnchor="middle" fill={C.textMuted} fontSize="8">
          ↻
        </text>

        {/* Bottom 6-Tab Nav Bar */}
        <rect x={14} y={346} width={188} height={34} rx={14} fill="#FFFFFF" fillOpacity="0.92" />
        {["Home", "Habits", "Tasks", "Chat", "Money", "Tiers"].map((lbl, i) => {
          const tx = 29 + i * 31.5;
          const active = focusRunning ? i === 1 : i === 0;
          return (
            <g key={lbl}>
              <circle cx={tx} cy={358} r={active ? 4.2 : 3} fill={active ? C.royal : "#94A3B8"} />
              <text
                x={tx}
                y={371}
                textAnchor="middle"
                fill={active ? C.royal : C.textMuted}
                fontSize="5.4"
                fontFamily={FONT_SANS}
                fontWeight={active ? "700" : "500"}
              >
                {lbl}
              </text>
            </g>
          );
        })}
      </TitaniumPhoneFrame>

      {/* Live Floating Reward Popups */}
      <FloatingRewardBadge
        x={292}
        y={144}
        w={72}
        label="+45 XP!"
        bg="#F59E0B"
        textColor="#090A0F"
        triggerKey={`xp-${tick}-${beat}`}
        show={beat === 1}
        reduced={reduced}
      />
      <FloatingRewardBadge
        x={448}
        y={216}
        w={82}
        label="+15 XP Habit"
        bg="#10B981"
        textColor="#FFFFFF"
        triggerKey={`habit-${tick}-${beat}`}
        show={beat === 2}
        reduced={reduced}
      />

      {/* Interactive Choreographed Cursor */}
      <ChoreographedCursor
        target={CURSOR_TARGETS[beat]}
        clickKey={tick}
        accent="#F59E0B"
        reduced={reduced}
      />

      <FloatingCalloutChip
        x={20}
        y={114}
        w={158}
        label={beat > 0 ? `XP GAINED · ${xpValue}` : "+45 XP STREAK"}
        sublabel="Click To-Do → Earn XP"
        accent="#22C55E"
        reduced={reduced}
      />
      <FloatingCalloutChip
        x={494}
        y={368}
        w={166}
        label="SQFLITE + AXUM"
        sublabel="14ms WebSocket Dual Sync"
        accent="#2563EB"
        delay={0.2}
        reduced={reduced}
      />
    </g>
  );
};

export default GrowthMotionScene;
