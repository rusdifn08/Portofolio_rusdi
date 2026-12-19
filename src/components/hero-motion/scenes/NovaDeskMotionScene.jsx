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
  AnimatedRingProgress,
  ChoreographedCursor,
  DesktopAppShell,
  FloatingCalloutChip,
} from "../primitives/MotionChrome";
import {
  FloatingRewardBadge,
  useMotionBeats,
} from "../primitives/useMotionBeats";
import { PixelCatSprite, StarburstLogoIcon } from "../primitives/AppIcons";

const C = PALETTES.novadesk;

const SIDEBAR_MENUS = [
  "Overview",
  "App Folders & Launcher",
  "Koleksi Tema (96)",
  "Profil & Atmosfer",
  "Pets, Animals & Shop",
  "Display & Settings",
  "Tasks & Kanban",
  "Time-Blocking",
  "Habits & Garden",
  "Sticky Notes & FTS5",
  "Audio Studio",
];

const CURSOR_TARGETS = [
  { x: 374, y: 244 }, // Beat 0: hovering unchecked quest
  { x: 364, y: 244 }, // Beat 1: clicking quest -> +50 XP!
  { x: 526, y: 246 }, // Beat 2: clicking +250ml hydration!
];

const NovaDeskMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const winX = 48;
  const winY = 56;
  const winW = 584;
  const winH = 346;

  const questDone = beat >= 1;
  const hydrated = beat === 2;
  const xpText = beat === 0 ? "8420 XP" : beat === 1 ? "8470 XP" : "8490 XP";
  const waterMl = hydrated ? "2000 / 2500 ml" : "1750 / 2500 ml";
  const waterPct = hydrated ? 0.8 : 0.7;

  return (
    <g>
      <DesktopAppShell x={winX} y={winY} w={winW} h={winH} rx={16} fill={C.canvas} stroke="#FFFFFF" strokeOpacity={0.38} strokeWidth={1.3}>
        <defs>
          <clipPath id="novaDeskClip">
            <rect x={winX} y={winY} width={winW} height={winH} rx={16} />
          </clipPath>
        </defs>

        <g clipPath="url(#novaDeskClip)">
          <rect x={winX} y={winY} width={132} height={winH} fill={C.sidebar} />
          <line x1={winX + 132} y1={winY} x2={winX + 132} y2={winY + winH} stroke={C.border} />

          <rect x={winX + 8} y={winY + 10} width={116} height={34} rx={9} fill={C.canvas} stroke={C.border} />
          <rect x={winX + 14} y={winY + 16} width={22} height={22} rx={6} fill="#0F172A" />
          <StarburstLogoIcon x={winX + 16} y={winY + 18} size={18} />
          <text x={winX + 42} y={winY + 26} fill={C.textPrimary} fontSize="8.8" fontFamily={FONT_DISPLAY} fontWeight="700">
            NovaDesk
          </text>
          <text x={winX + 42} y={winY + 36} fill={C.textMuted} fontSize="5.8" fontFamily={FONT_SANS}>
            Supernova Desktop
          </text>

          {/* Live XP Sidebar Card */}
          <rect x={winX + 8} y={winY + 50} width={116} height={34} rx={9} fill={beat > 0 ? "#ECFDF5" : C.canvas} stroke={beat > 0 ? "#86EFAC" : C.border} />
          <text x={winX + 16} y={winY + 64} fill={C.textPrimary} fontSize="7.6" fontFamily={FONT_SANS} fontWeight="700">
            Rusdi Fadli N.
          </text>
          <text x={winX + 116} y={winY + 64} textAnchor="end" fill={C.amberDeep} fontSize="7" fontFamily={FONT_MONO} fontWeight="700">
            Lv.14
          </text>
          <text x={winX + 16} y={winY + 76} fill={C.textMuted} fontSize="6.2" fontFamily={FONT_MONO}>
            2480 pts
          </text>
          <motion.text
            key={xpText}
            x={winX + 116}
            y={winY + 76}
            textAnchor="end"
            fill={beat > 0 ? "#047857" : C.textPrimary}
            fontSize="6.2"
            fontFamily={FONT_MONO}
            fontWeight="700"
            initial={reduced ? undefined : { opacity: 0.45 }}
            animate={{ opacity: 1 }}
          >
            {xpText}
          </motion.text>

          {SIDEBAR_MENUS.map((label, i) => {
            const my = winY + 94 + i * 20.5;
            const active = i === 0;
            return (
              <g key={label}>
                {active && <rect x={winX + 8} y={my} width={116} height={17.5} rx={8.5} fill={C.amber} />}
                <circle cx={winX + 20} cy={my + 8.8} r={2.8} fill={active ? "#FFFFFF" : "#A8A29E"} />
                <text x={winX + 28} y={my + 11.4} fill={active ? "#FFFFFF" : C.textMuted} fontSize="6.8" fontFamily={FONT_SANS} fontWeight={active ? "700" : "500"}>
                  {label}
                </text>
              </g>
            );
          })}
          <text x={winX + 12} y={winY + winH - 12} fill={C.textMuted} fontSize="6" fontFamily={FONT_MONO}>
            100% Offline-First · high_60
          </text>

          <text x={winX + 146} y={winY + 26} fill={C.textPrimary} fontSize="13" fontFamily={FONT_DISPLAY} fontWeight="700">
            Overview
          </text>
          <text x={winX + 146} y={winY + 38} fill={C.textMuted} fontSize="6.4" fontFamily={FONT_SANS}>
            Active Theme: Ruang Tamu Berlint &amp; Papan Misi · 96 Live Scenes
          </text>

          {/* Card 1: Pomodoro Focus */}
          <rect x={winX + 146} y={winY + 76} width={140} height={140} rx={12} fill={C.surface} stroke={C.border} />
          <text x={winX + 158} y={winY + 94} fill={C.textMuted} fontSize="6.6" fontFamily={FONT_MONO} fontWeight="700">
            POMODORO FOCUS
          </text>
          <AnimatedRingProgress cx={winX + 186} cy={winY + 136} radius={26} strokeWidth={5} trackColor="#E7E5E4" progressColor={C.amber} targetRatio={hydrated ? 0.8 : 0.72} startRatio={0.4} reduced={reduced}>
            <text x={winX + 186} y={winY + 139} textAnchor="middle" fill={C.textPrimary} fontSize="9.5" fontFamily={FONT_MONO} fontWeight="700">
              {hydrated ? "18:43" : "18:44"}
            </text>
          </AnimatedRingProgress>
          <text x={winX + 220} y={winY + 132} fill={C.amberDeep} fontSize="7.4" fontFamily={FONT_SANS} fontWeight="700">
            Deep Focus
          </text>
          <text x={winX + 220} y={winY + 144} fill={C.textMuted} fontSize="5.8" fontFamily={FONT_SANS}>
            SQLite WAL + FTS5
          </text>
          <rect x={winX + 156} y={winY + 182} width={86} height={22} rx={11} fill={C.amber} />
          <text x={winX + 199} y={winY + 195.5} textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontFamily={FONT_SANS} fontWeight="700">
            ❚❚ Pause
          </text>

          {/* Card 2: Interactive Quick Quests */}
          <rect x={winX + 294} y={winY + 76} width={140} height={140} rx={12} fill={C.surface} stroke={questDone ? "#86EFAC" : C.border} />
          <text x={winX + 306} y={winY + 94} fill={C.textMuted} fontSize="6.6" fontFamily={FONT_MONO} fontWeight="700">
            QUICK QUESTS
          </text>
          <text x={winX + 306} y={winY + 111} fill={C.textPrimary} fontSize="7.4" fontFamily={FONT_SANS} fontWeight="700">
            {questDone ? "To-Do · 2/3 selesai" : "To-Do · 1/3 selesai"}
          </text>
          <rect x={winX + 306} y={winY + 120} width={116} height={20} rx={10} fill={C.stone} />
          <text x={winX + 316} y={winY + 132.5} fill={C.textMuted} fontSize="6.2" fontFamily={FONT_SANS}>
            + Tambah tugas...
          </text>
          <circle cx={winX + 412} cy={winY + 130} r={8} fill={C.amber} />
          <text x={winX + 412} y={winY + 133} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
            +
          </text>
          <rect x={winX + 304} y={winY + 150} width={120} height={22} rx={7} fill={C.canvas} stroke={C.border} />
          <circle cx={winX + 314} cy={winY + 161} r={4} fill={C.emerald} />
          <text x={winX + 322} y={winY + 163.5} fill={C.textPrimary} fontSize="6.2" fontFamily={FONT_SANS}>
            Ship SQLite WAL + FTS5
          </text>
          {/* 2nd Quest checked on beat 1! */}
          <rect x={winX + 304} y={winY + 178} width={120} height={22} rx={7} fill={questDone ? "#ECFDF5" : C.canvas} stroke={questDone ? "#86EFAC" : C.border} />
          <circle cx={winX + 314} cy={winY + 189} r={4} fill={questDone ? C.emerald : "none"} stroke={questDone ? C.emerald : C.amber} strokeWidth="1.2" />
          <text x={winX + 322} y={winY + 191.5} fill={questDone ? "#047857" : C.textPrimary} fontSize="6.2" fontFamily={FONT_SANS} fontWeight={questDone ? "700" : "400"}>
            Calibrate 38 anim sprites
          </text>

          {/* Card 3: Interactive Wellness Check */}
          <rect x={winX + 442} y={winY + 76} width={130} height={140} rx={12} fill={hydrated ? "#ECFDF5" : C.surface} stroke={hydrated ? "#86EFAC" : C.border} />
          <text x={winX + 454} y={winY + 94} fill={C.textMuted} fontSize="6.6" fontFamily={FONT_MONO} fontWeight="700">
            WELLNESS CHECK
          </text>
          <motion.text key={waterMl} x={winX + 454} y={winY + 118} fill={C.textPrimary} fontSize="11.2" fontFamily={FONT_DISPLAY} fontWeight="700" initial={reduced ? undefined : { opacity: 0.45 }} animate={{ opacity: 1 }}>
            {waterMl}
          </motion.text>
          <text x={winX + 454} y={winY + 130} fill={hydrated ? "#047857" : C.textMuted} fontSize="6.4" fontFamily={FONT_SANS}>
            Hydration ({hydrated ? "80%" : "70%"})
          </text>
          <rect x={winX + 454} y={winY + 146} width={106} height={7} rx={3.5} fill={C.stone} />
          <motion.rect
            x={winX + 454}
            y={winY + 146}
            width={106}
            height={7}
            rx={3.5}
            fill={hydrated ? C.emerald : C.amber}
            initial={false}
            animate={{ scaleX: waterPct }}
            transition={reduced ? undefined : { duration: 0.5, ease: EASE_EXPO }}
            style={{ transformOrigin: `${winX + 454}px ${winY + 149.5}px` }}
          />
          <rect x={winX + 454} y={winY + 182} width={106} height={20} rx={10} fill={hydrated ? C.emerald : C.stone} />
          <text x={winX + 507} y={winY + 194.5} textAnchor="middle" fill={hydrated ? "#FFFFFF" : C.textPrimary} fontSize="6.2" fontFamily={FONT_MONO} fontWeight="700">
            {hydrated ? "✓ +250ml Added" : "+250ml Water"}
          </text>

          {/* Bottom Showcase + Roaming Pixel Cat */}
          <rect x={winX + 146} y={winY + 226} width={426} height={106} rx={12} fill={C.surface} stroke={C.border} />
          <text x={winX + 160} y={winY + 247} fill={C.amberDeep} fontSize="8.8" fontFamily={FONT_DISPLAY} fontWeight="700">
            Desktop Wallpaper Layer
          </text>
          <text x={winX + 160} y={winY + 261} fill={C.textMuted} fontSize="6.4" fontFamily={FONT_SANS}>
            Runs behind desktop icons with 96 living scenes &amp; roaming pets.
          </text>
          <rect x={winX + 160} y={winY + 286} width={88} height={22} rx={11} fill={C.amber} />
          <text x={winX + 204} y={winY + 299.5} textAnchor="middle" fill="#FFFFFF" fontSize="6.6" fontFamily={FONT_SANS} fontWeight="700">
            Browse 96 Themes
          </text>

          <line x1={winX + 368} y1={winY + 240} x2={winX + 368} y2={winY + 318} stroke={C.border} strokeDasharray="3 3" />
          <text x={winX + 382} y={winY + 247} fill={C.textPrimary} fontSize="8.4" fontFamily={FONT_DISPLAY} fontWeight="700">
            Always-On-Top Pets
          </text>
          <rect x={winX + 382} y={winY + 272} width={174} height={42} rx={9} fill="#181B26" />
          <motion.g animate={reduced ? undefined : { x: [0, 128, 0] }} transition={reduced ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <PixelCatSprite x={winX + 392} y={winY + 286} scale={1.7} />
          </motion.g>

          <FloatingRewardBadge x={364} y={208} w={72} label="+50 XP!" bg="#F59E0B" textColor="#090A0F" triggerKey={`ndxp-${tick}-${beat}`} show={beat === 1} reduced={reduced} />
          <FloatingRewardBadge x={502} y={208} w={92} label="+250ml Hydrated" bg="#10B981" textColor="#FFFFFF" triggerKey={`water-${tick}-${beat}`} show={hydrated} reduced={reduced} />

          <ChoreographedCursor target={CURSOR_TARGETS[beat]} clickKey={tick} accent={C.amber} reduced={reduced} />
        </g>
      </DesktopAppShell>

      <FloatingCalloutChip x={22} y={24} w={168} label="RUST + PIXIJS V8" sublabel="Click Quest → +50 XP" accent="#F59E0B" reduced={reduced} />
      <FloatingCalloutChip x={494} y={386} w={164} label="SQLITE WAL + FTS5" sublabel="100% Offline-First Suite" accent="#10B981" delay={0.2} reduced={reduced} />
    </g>
  );
};

export default NovaDeskMotionScene;
