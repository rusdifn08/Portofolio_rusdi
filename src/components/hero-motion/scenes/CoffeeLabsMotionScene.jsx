import React from "react";
import { motion } from "framer-motion";
import {
  FONT_DISPLAY,
  FONT_MONO,
  FONT_SANS,
  PALETTES,
} from "../tokens/motionTokens";
import {
  AnimatedRingProgress,
  ChoreographedCursor,
  FloatingCalloutChip,
  TitaniumPhoneFrame,
} from "../primitives/MotionChrome";
import {
  FloatingRewardBadge,
  useMotionBeats,
} from "../primitives/useMotionBeats";
import { CoffeeCupIcon } from "../primitives/AppIcons";

const C = PALETTES.coffee;

const POUR_STEPS = [
  {
    title: "1. Blooming & Gentle Swirl",
    meta: "45g · 00:40",
    sub: "Tuang 45g perlahan lalu goyangkan dripper 2x.",
  },
  {
    title: "2. First Sweetness Pour",
    meta: "140g · 01:25",
    sub: "Aliran stabil 5g/detik memutar keluar.",
  },
  {
    title: "3. Melodrip Clarity Pour",
    meta: "240g · 02:30",
    sub: "Tuang rendah untuk kejernihan rasa akhir.",
  },
];

const CURSOR_TARGETS = [
  { x: 294, y: 222 }, // Beat 0: hovering Start Pour
  { x: 294, y: 222 }, // Beat 1: clicking Start Pour -> Blooming 45g!
  { x: 290, y: 314 }, // Beat 2: clicking Step 2 -> Sweetness 140g!
];

const CoffeeLabsMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const timerText = beat === 0 ? "00:16" : beat === 1 ? "00:40" : "01:22";
  const weightText = beat === 0 ? "26g / 240g" : beat === 1 ? "45g / 240g" : "140g / 240g";
  const ringTarget = beat === 0 ? 0.24 : beat === 1 ? 0.44 : 0.72;
  const activeStepIdx = beat === 2 ? 1 : 0;

  return (
    <g>
      {/* Secondary Back Angled Phone */}
      <TitaniumPhoneFrame
        w={186}
        h={342}
        rx={30}
        screenBg={C.cream}
        bezelFill={C.bezel}
        bezelStroke={C.bezelStroke}
        statusDark
        clipId="coffeeBackClip"
        transform="translate(362, 66) rotate(7)"
      >
        <text x={18} y={44} fill={C.textMuted} fontSize="6.5" fontFamily={FONT_SANS}>
          Selamat pagi, Q-Grader
        </text>
        <text x={18} y={56} fill={C.espressoDeep} fontSize="9.5" fontFamily={FONT_DISPLAY} fontWeight="700">
          Barista Rusdi · Lv.12
        </text>
        <rect x={122} y={42} width={46} height={15} rx={7.5} fill={C.goldSoft} stroke={C.gold} strokeWidth="0.7" />
        <text x={145} y={52} textAnchor="middle" fill="#92400E" fontSize="6.4" fontFamily={FONT_MONO} fontWeight="700">
          14 Hari
        </text>

        <rect x={14} y={68} width={158} height={82} rx={12} fill={C.espresso} />
        <text x={24} y={84} fill={C.gold} fontSize="6" fontFamily={FONT_MONO} fontWeight="700">
          SMART BEAN RECOMMENDER
        </text>
        <text x={24} y={99} fill="#FFFFFF" fontSize="9.5" fontFamily={FONT_DISPLAY} fontWeight="700">
          Seduh Kopi Presisi,
        </text>
        <text x={24} y={111} fill="#FFFFFF" fontSize="9.5" fontFamily={FONT_DISPLAY} fontWeight="700">
          Standar Juara Dunia
        </text>
        <rect x={24} y={122} width={66} height={18} rx={9} fill={C.gold} />
        <text x={57} y={133.5} textAnchor="middle" fill="#1C1917" fontSize="6.5" fontFamily={FONT_SANS} fontWeight="800">
          Mulai Seduh V60
        </text>

        {[
          { x: 14, label: "Brew AI", bg: "#FEF3C7", dot: "#ECA400" },
          { x: 69, label: "Grinder", bg: "#E0F2FE", dot: "#0284C7" },
          { x: 124, label: "Kasir POS", bg: "#DCFCE7", dot: "#16A34A" },
        ].map((t) => (
          <g key={t.label}>
            <rect x={t.x} y={160} width={48} height={44} rx={10} fill={C.surface} stroke={C.border} />
            <circle cx={t.x + 24} cy={176} r={9} fill={t.bg} />
            <circle cx={t.x + 24} cy={176} r={4} fill={t.dot} />
            <text x={t.x + 24} y={196} textAnchor="middle" fill={C.espressoDeep} fontSize="6.5" fontFamily={FONT_SANS} fontWeight="700">
              {t.label}
            </text>
          </g>
        ))}

        <rect x={14} y={240} width={158} height={62} rx={12} fill={C.surface} stroke={C.border} />
        <rect x={22} y={248} width={44} height={46} rx={8} fill="#78350F" />
        <text x={44} y={272} textAnchor="middle" fill={C.goldSoft} fontSize="6.2" fontFamily={FONT_MONO} fontWeight="700">
          DAY 9
        </text>
        <text x={74} y={263} fill={C.espressoDeep} fontSize="8.5" fontFamily={FONT_DISPLAY} fontWeight="700">
          Java Preanger
        </text>
        <text x={74} y={275} fill={C.textMuted} fontSize="6.6" fontFamily={FONT_SANS}>
          Natural Anaerob · Sweet Spot
        </text>
      </TitaniumPhoneFrame>

      {/* Primary Front Titanium Phone */}
      <TitaniumPhoneFrame
        w={216}
        h={396}
        rx={34}
        screenBg={C.cream}
        bezelFill={C.bezel}
        accentStroke={C.gold}
        statusDark
        clipId="coffeeFrontClip"
        transform="translate(178, 36) rotate(-3)"
      >
        <text x={108} y={42} textAnchor="middle" fill={C.roast} fontSize="6.8" fontFamily={FONT_MONO} fontWeight="700" letterSpacing="0.8">
          LIVE GUIDED POUR · ORIGAMI
        </text>
        <text x={108} y={56} textAnchor="middle" fill={C.espressoDeep} fontSize="11.2" fontFamily={FONT_DISPLAY} fontWeight="700">
          WBC Mindful Signature Pour
        </text>
        <text x={108} y={67} textAnchor="middle" fill={C.textMuted} fontSize="6.8" fontFamily={FONT_SANS}>
          Mikael Jasin · 93°C · 21 Klik (Med-Fine)
        </text>

        {/* Animated Pour Ring */}
        <circle cx={108} cy={124} r={46} fill="#FFFFFF" stroke={C.border} strokeWidth="1" />
        <AnimatedRingProgress
          cx={108}
          cy={124}
          radius={40}
          strokeWidth={7.5}
          trackColor="#EAE2D8"
          progressColor={beat === 2 ? "#ECA400" : C.espresso}
          targetRatio={ringTarget}
          startRatio={0.2}
          duration={0.65}
          reduced={reduced}
        >
          <motion.text
            key={timerText}
            x={108}
            y={121}
            textAnchor="middle"
            fill={C.espressoDeep}
            fontSize="18"
            fontFamily={FONT_MONO}
            fontWeight="700"
            initial={reduced ? undefined : { opacity: 0.45 }}
            animate={{ opacity: 1 }}
          >
            {timerText}
          </motion.text>
          <text x={108} y={133} textAnchor="middle" fill={C.textMuted} fontSize="6.5" fontFamily={FONT_SANS}>
            Target 02:30
          </text>
          <rect x={78} y={139} width={60} height={14} rx={7} fill="#DCFCE7" />
          <text x={108} y={148.5} textAnchor="middle" fill="#15803D" fontSize="6.5" fontFamily={FONT_MONO} fontWeight="700">
            {weightText}
          </text>
        </AnimatedRingProgress>

        {/* Interactive Pour Button */}
        <circle cx={58} cy={184} r={10} fill={C.surface} stroke={C.border} />
        <text x={58} y={187} textAnchor="middle" fill={C.espresso} fontSize="8" fontWeight="700">
          ↻
        </text>
        <rect x={74} y={173} width={68} height={22} rx={11} fill={beat > 0 ? "#15803D" : C.espresso} />
        <text x={108} y={187} textAnchor="middle" fill="#FFFFFF" fontSize="7.4" fontFamily={FONT_SANS} fontWeight="700">
          {beat > 0 ? "❚❚ Pouring" : "▶ Start Pour"}
        </text>
        <rect x={148} y={174} width={28} height={20} rx={10} fill={C.surface} stroke={C.border} />
        <text x={162} y={186.5} textAnchor="middle" fill={C.espresso} fontSize="6.8" fontFamily={FONT_MONO} fontWeight="700">
          +10s
        </text>

        <text x={20} y={214} fill={C.textMuted} fontSize="6.8" fontFamily={FONT_SANS} fontWeight="600">
          Rasio Dosis (15g kopi)
        </text>
        {[
          { x: 120, label: "1:15", active: false },
          { x: 146, label: "1:16", active: true },
          { x: 172, label: "1:17", active: false },
        ].map((r) => (
          <g key={r.label}>
            <rect x={r.x} y={204} width={23} height={14} rx={4.5} fill={r.active ? C.gold : C.surface} stroke={r.active ? C.gold : C.border} />
            <text x={r.x + 11.5} y={213.5} textAnchor="middle" fill={r.active ? "#1C1917" : C.textMuted} fontSize="6.4" fontFamily={FONT_MONO} fontWeight="700">
              {r.label}
            </text>
          </g>
        ))}

        {/* Interactive Step Selection Cards */}
        {POUR_STEPS.map((step, idx) => {
          const sy = 226 + idx * 37;
          const isActive = idx === activeStepIdx;
          const isDone = idx < activeStepIdx;
          return (
            <g key={step.title}>
              <rect
                x={18}
                y={sy}
                width={180}
                height={32}
                rx={9}
                fill={isActive ? C.espresso : isDone ? "#ECFDF5" : C.surface}
                stroke={isActive ? C.espresso : isDone ? "#86EFAC" : C.border}
              />
              <text x={27} y={sy + 12.5} fill={isActive ? "#FFFFFF" : isDone ? "#15803D" : C.espressoDeep} fontSize="7.4" fontFamily={FONT_SANS} fontWeight="700">
                {isDone ? `✓ ${step.title}` : step.title}
              </text>
              <text x={189} y={sy + 12.5} textAnchor="end" fill={isActive ? C.goldSoft : isDone ? "#15803D" : C.roast} fontSize="6.5" fontFamily={FONT_MONO} fontWeight="700">
                {step.meta}
              </text>
              <text x={27} y={sy + 24} fill={isActive ? "#E6DDD2" : C.textMuted} fontSize="6.1" fontFamily={FONT_SANS}>
                {step.sub}
              </text>
            </g>
          );
        })}

        {/* Bottom Nav Bar */}
        <rect x={14} y={346} width={188} height={36} rx={16} fill="#FFFFFF" stroke={C.border} />
        {["Beranda", "Resep", "", "Lab & POS", "Barista"].map((lbl, i) => {
          const tx = 32 + i * 38;
          if (i === 2) {
            return (
              <g key="fab">
                <circle cx={108} cy={352} r={16} fill={C.espresso} stroke={C.gold} strokeWidth="1.5" />
                <CoffeeCupIcon x={100} y={344} size={16} color="#FFFFFF" />
              </g>
            );
          }
          return (
            <g key={lbl}>
              <circle cx={tx} cy={359} r={3.2} fill={C.textMuted} fillOpacity="0.45" />
              <text x={tx} y={373} textAnchor="middle" fill={C.textMuted} fontSize="5.8" fontFamily={FONT_SANS}>
                {lbl}
              </text>
            </g>
          );
        })}
      </TitaniumPhoneFrame>

      <FloatingRewardBadge
        x={306}
        y={152}
        w={86}
        label="Bloom 45g ✓"
        bg="#10B981"
        textColor="#FFFFFF"
        triggerKey={`bloom-${tick}-${beat}`}
        show={beat === 1}
        reduced={reduced}
      />
      <FloatingRewardBadge
        x={300}
        y={254}
        w={98}
        label="Sweetness 140g"
        bg="#ECA400"
        textColor="#1C1917"
        triggerKey={`sweet-${tick}-${beat}`}
        show={beat === 2}
        reduced={reduced}
      />

      <ChoreographedCursor target={CURSOR_TARGETS[beat]} clickKey={tick} accent={C.gold} reduced={reduced} />

      <FloatingCalloutChip x={20} y={112} w={158} label="BREW DOCTOR AI" sublabel={`Live · ${weightText}`} accent="#ECA400" reduced={reduced} />
      <FloatingCalloutChip x={494} y={368} w={164} label="FLUTTER 120 FPS" sublabel="Click Start → Guided Pour" accent="#10B981" delay={0.2} reduced={reduced} />
    </g>
  );
};

export default CoffeeLabsMotionScene;
