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
import { PixelCatSprite } from "../primitives/AppIcons";

const C = PALETTES.novadesk;

const TASKBAR_APPS = ["#2F6FE0", "#F59E0B", "#10B981", "#8B5CF6", "#EF4444"];

const CURSOR_TARGETS = [
  { x: 372, y: 150 }, // Beat 0: hover unchecked quest on wallpaper widget
  { x: 362, y: 150 }, // Beat 1: click quest -> +50 XP
  { x: 530, y: 330 }, // Beat 2: click hydration -> +250ml
];

/**
 * NovaDesk living wallpaper running on a Windows 11 desktop:
 * pegboard wallpaper, pinned widgets, desktop icons, centered taskbar.
 */
const NovaDeskMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const winX = 48;
  const winY = 56;
  const winW = 584;
  const winH = 346;
  const taskH = 26;
  const deskH = winH - taskH;

  const questDone = beat >= 1;
  const hydrated = beat === 2;
  const waterPct = hydrated ? 0.8 : 0.7;

  const card = (x, y, w, h, fill = "#FBF8F1") => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} fill={fill} stroke="#E7E1D3" strokeWidth={0.8} />
      <circle cx={x + w / 2} cy={y - 1} r={3.2} fill="#B8814A" />
    </g>
  );

  return (
    <g>
      <DesktopAppShell x={winX} y={winY} w={winW} h={winH} rx={12} fill="#E9EDF2" stroke="#FFFFFF" strokeOpacity={0.38} strokeWidth={1.3}>
        <defs>
          <clipPath id="novaDeskClip">
            <rect x={winX} y={winY} width={winW} height={winH} rx={12} />
          </clipPath>
          <pattern id="novaPeg" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect x="2" y="2" width="2.6" height="7" rx="1.3" fill="#D3DAE3" />
            <rect x="9" y="9" width="2.6" height="7" rx="1.3" fill="#D3DAE3" />
          </pattern>
        </defs>

        <g clipPath="url(#novaDeskClip)">
          {/* Windows 11 desktop wallpaper = NovaDesk pegboard */}
          <rect x={winX} y={winY} width={winW} height={deskH} fill="#E9EDF2" />
          <rect x={winX} y={winY} width={winW} height={deskH} fill="url(#novaPeg)" />

          {/* Calendar widget */}
          {card(winX + 12, winY + 14, 112, 92)}
          <text x={winX + 22} y={winY + 30} fill="#3B362C" fontSize="7.4" fontFamily={FONT_SANS} fontWeight="700">
            Desember 2026
          </text>
          {Array.from({ length: 28 }).map((_, i) => (
            <text key={i} x={winX + 24 + (i % 7) * 14} y={winY + 44 + Math.floor(i / 7) * 13} textAnchor="middle" fill={i === 19 ? "#FFFFFF" : "#5A5244"} fontSize="5.4" fontFamily={FONT_SANS}>
              {i + 1}
            </text>
          ))}
          <circle cx={winX + 24 + 5 * 14} cy={winY + 44 + 2 * 13 - 1.8} r={5.2} fill="#4B8DF2" />
          <text x={winX + 24 + 5 * 14} y={winY + 44 + 2 * 13} textAnchor="middle" fill="#FFFFFF" fontSize="5.4" fontFamily={FONT_SANS} fontWeight="700">
            20
          </text>

          {/* Stats widget */}
          {card(winX + 12, winY + 118, 112, 52)}
          {["3", "75", "4"].map((n, i) => (
            <g key={n}>
              <rect x={winX + 18 + i * 34} y={winY + 126} width={30} height={24} rx={7} fill="#EFE8D8" />
              <text x={winX + 33 + i * 34} y={winY + 140} textAnchor="middle" fill="#4B8DF2" fontSize="8" fontFamily={FONT_DISPLAY} fontWeight="700">
                {i === 2 && questDone ? "5" : n}
              </text>
            </g>
          ))}
          <rect x={winX + 18} y={winY + 155} width={100} height={10} rx={5} fill="#4B8DF2" />

          {/* Scratchpad */}
          {card(winX + 12, winY + 182, 80, 56, "#FBDCE3")}
          <text x={winX + 20} y={winY + 197} fill="#3B362C" fontSize="6" fontFamily={FONT_SANS} fontWeight="700">
            Quick Scratchpad
          </text>
          <text x={winX + 20} y={winY + 210} fill="#5A5244" fontSize="5.4" fontFamily={FONT_SANS}>
            Stay hydrated &amp;
          </text>
          <text x={winX + 20} y={winY + 220} fill="#5A5244" fontSize="5.4" fontFamily={FONT_SANS}>
            take cozy breaks.
          </text>

          {/* Quote widget */}
          {card(winX + 136, winY + 14, 120, 32)}
          <text x={winX + 146} y={winY + 29} fill="#3B362C" fontSize="6.4" fontFamily={FONT_SANS} fontStyle="italic">
            "Cintai diri sendiri!"
          </text>
          <text x={winX + 146} y={winY + 39} fill="#8A8171" fontSize="5" fontFamily={FONT_SANS}>
            — MochiDesk
          </text>

          {/* Polaroid */}
          <g transform={`rotate(-2 ${winX + 190} ${winY + 108})`}>
            <rect x={winX + 140} y={winY + 58} width={100} height={98} fill="#FFFFFF" />
            <rect x={winX + 146} y={winY + 64} width={88} height={74} fill="#B9A9A0" />
            <rect x={winX + 146} y={winY + 64} width={88} height={74} fill="#7C8AA5" opacity={0.45} />
            <text x={winX + 190} y={winY + 150} textAnchor="middle" fill="#555" fontSize="5.4" fontFamily={FONT_SANS}>
              kenangan ♥
            </text>
          </g>

          {/* Interactive To-Do widget */}
          {card(winX + 268, winY + 14, 140, 82, questDone ? "#FBFFF8" : "#FBF8F1")}
          <text x={winX + 278} y={winY + 30} fill="#8A8171" fontSize="5.6" fontFamily={FONT_MONO} fontWeight="700">
            {questDone ? "TO-DO · 4/4 SELESAI" : "TO-DO · 3/4 SELESAI"}
          </text>
          <rect x={winX + 276} y={winY + 38} width={124} height={16} rx={6} fill="#FFFDF8" stroke="#E5DFD0" />
          <circle cx={winX + 286} cy={winY + 46} r={3.4} fill="none" stroke="#10B981" />
          <circle cx={winX + 286} cy={winY + 46} r={3.4} fill="#10B981" />
          <text x={winX + 294} y={winY + 48.4} fill="#3B362C" fontSize="5.8" fontFamily={FONT_SANS}>
            Ship SQLite WAL + FTS5
          </text>
          <rect x={winX + 276} y={winY + 60} width={124} height={16} rx={6} fill={questDone ? "#ECFDF5" : "#FFFDF8"} stroke={questDone ? "#86EFAC" : "#E5DFD0"} />
          <circle cx={winX + 286} cy={winY + 68} r={3.4} fill={questDone ? "#10B981" : "none"} stroke={questDone ? "#10B981" : "#F59E0B"} strokeWidth="1.2" />
          <text x={winX + 294} y={winY + 70.4} fill={questDone ? "#047857" : "#3B362C"} fontSize="5.8" fontFamily={FONT_SANS} fontWeight={questDone ? "700" : "400"}>
            Calibrate 38 anim sprites
          </text>

          {/* Focus note */}
          {card(winX + 268, winY + 110, 140, 34, "#FDF3D6")}
          <text x={winX + 278} y={winY + 124} fill="#4B8DF2" fontSize="5" fontFamily={FONT_MONO} fontWeight="700">
            NIAT FOKUS HARI INI
          </text>
          <text x={winX + 278} y={winY + 136} fill="#3B362C" fontSize="5.6" fontFamily={FONT_SANS}>
            Selesaikan satu target paling berdampak
          </text>

          {/* Pomodoro widget */}
          {card(winX + 424, winY + 14, 148, 66)}
          <text x={winX + 434} y={winY + 28} fill="#4B8DF2" fontSize="5.6" fontFamily={FONT_MONO} fontWeight="700">
            FOCUS READY
          </text>
          <AnimatedRingProgress cx={winX + 458} cy={winY + 52} radius={13} strokeWidth={3.2} trackColor="#E7E5E4" progressColor="#F59E0B" targetRatio={hydrated ? 0.8 : 0.72} startRatio={0.4} reduced={reduced}>
            <text x={winX + 458} y={winY + 54} textAnchor="middle" fill="#3B362C" fontSize="5.2" fontFamily={FONT_MONO} fontWeight="700">
              15:00
            </text>
          </AnimatedRingProgress>
          <rect x={winX + 482} y={winY + 46} width={80} height={14} rx={7} fill="#4B8DF2" />
          <text x={winX + 522} y={winY + 56} textAnchor="middle" fill="#FFFFFF" fontSize="6" fontFamily={FONT_SANS} fontWeight="700">
            ▶ Mulai
          </text>

          {/* Interactive Habit / Wellness widget */}
          {card(winX + 424, winY + 96, 148, 92, hydrated ? "#F2FDF7" : "#FBF8F1")}
          <text x={winX + 434} y={winY + 112} fill="#10B981" fontSize="5.6" fontFamily={FONT_MONO} fontWeight="700">
            WELLNESS · HYDRATION
          </text>
          <motion.text key={hydrated ? "w2" : "w1"} x={winX + 434} y={winY + 130} fill="#3B362C" fontSize="9.6" fontFamily={FONT_DISPLAY} fontWeight="700" initial={reduced ? undefined : { opacity: 0.45 }} animate={{ opacity: 1 }}>
            {hydrated ? "2000 / 2500 ml" : "1750 / 2500 ml"}
          </motion.text>
          <rect x={winX + 434} y={winY + 138} width={128} height={6} rx={3} fill="#E9E2D2" />
          <motion.rect
            x={winX + 434}
            y={winY + 138}
            width={128}
            height={6}
            rx={3}
            fill={hydrated ? "#10B981" : "#F59E0B"}
            initial={false}
            animate={{ scaleX: waterPct }}
            transition={reduced ? undefined : { duration: 0.5, ease: EASE_EXPO }}
            style={{ transformOrigin: `${winX + 434}px ${winY + 141}px` }}
          />
          <rect x={winX + 434} y={winY + 154} width={128} height={18} rx={9} fill={hydrated ? "#10B981" : "#E9E2D2"} />
          <text x={winX + 498} y={winY + 166} textAnchor="middle" fill={hydrated ? "#FFFFFF" : "#3B362C"} fontSize="6" fontFamily={FONT_MONO} fontWeight="700">
            {hydrated ? "✓ +250ml Added" : "+250ml Water"}
          </text>

          {/* Pet strip on wallpaper */}
          <rect x={winX + 268} y={winY + 160} width={140} height={34} rx={8} fill="#181B26" opacity={0.92} />
          <motion.g animate={reduced ? undefined : { x: [0, 100, 0] }} transition={reduced ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <PixelCatSprite x={winX + 278} y={winY + 168} scale={1.3} />
          </motion.g>

          {/* Desktop icons (right edge) */}
          {[
            ["Recycle", "#8AA0A8"],
            ["NovaDesk", "#F59E0B"],
            ["Notes", "#10B981"],
          ].map(([label, color], i) => (
            <g key={label}>
              <rect x={winX + winW - 34} y={winY + 196 + i * 40 - 22} width={20} height={20} rx={5} fill={color} />
              <text x={winX + winW - 24} y={winY + 196 + i * 40 + 2} textAnchor="middle" fill="#1F2937" fontSize="4.8" fontFamily={FONT_SANS}>
                {label}
              </text>
            </g>
          ))}

          {/* Windows 11 taskbar */}
          <rect x={winX} y={winY + deskH} width={winW} height={taskH} fill="#F3F5F9" opacity={0.95} />
          <line x1={winX} y1={winY + deskH} x2={winX + winW} y2={winY + deskH} stroke="#D7DCE4" />
          <g transform={`translate(${winX + winW / 2 - 78} ${winY + deskH + 8})`}>
            <rect width="4.2" height="4.2" fill="#2F6FE0" />
            <rect x="5" width="4.2" height="4.2" fill="#2F6FE0" />
            <rect y="5" width="4.2" height="4.2" fill="#2F6FE0" />
            <rect x="5" y="5" width="4.2" height="4.2" fill="#2F6FE0" />
          </g>
          <rect x={winX + winW / 2 - 62} y={winY + deskH + 5} width={52} height={16} rx={8} fill="#FFFFFF" stroke="#DADFE7" />
          <text x={winX + winW / 2 - 52} y={winY + deskH + 15.6} fill="#8A8F9B" fontSize="5.4" fontFamily={FONT_SANS}>
            Search
          </text>
          {TASKBAR_APPS.map((color, i) => (
            <g key={color}>
              {i === 1 && <rect x={winX + winW / 2 - 2 + i * 18 - 7} y={winY + deskH + 3} width={18} height={20} rx={5} fill="#FFFFFF" opacity={0.8} />}
              <rect x={winX + winW / 2 + i * 18 - 3} y={winY + deskH + 7} width={10} height={10} rx={3} fill={color} />
              {i === 1 && <rect x={winX + winW / 2 + i * 18 - 1} y={winY + deskH + 21} width={6} height={1.6} rx={0.8} fill="#2F6FE0" />}
            </g>
          ))}
          <text x={winX + winW - 10} y={winY + deskH + 11} textAnchor="end" fill="#222" fontSize="5.2" fontFamily={FONT_SANS}>
            10:13
          </text>
          <text x={winX + winW - 10} y={winY + deskH + 19} textAnchor="end" fill="#222" fontSize="5.2" fontFamily={FONT_SANS}>
            20/12/2026
          </text>

          <FloatingRewardBadge x={364} y={118} w={72} label="+50 XP!" bg="#F59E0B" textColor="#090A0F" triggerKey={`ndxp-${tick}-${beat}`} show={beat === 1} reduced={reduced} />
          <FloatingRewardBadge x={510} y={292} w={92} label="+250ml Hydrated" bg="#10B981" textColor="#FFFFFF" triggerKey={`water-${tick}-${beat}`} show={hydrated} reduced={reduced} />

          <ChoreographedCursor target={CURSOR_TARGETS[beat]} clickKey={tick} accent={C.amber} reduced={reduced} />
        </g>
      </DesktopAppShell>

      <FloatingCalloutChip x={22} y={24} w={168} label="WINDOWS 11 WALLPAPER" sublabel="Click Quest → +50 XP" accent="#F59E0B" reduced={reduced} />
      <FloatingCalloutChip x={494} y={386} w={164} label="SQLITE WAL + FTS5" sublabel="100% Offline-First Suite" accent="#10B981" delay={0.2} reduced={reduced} />
    </g>
  );
};

export default NovaDeskMotionScene;
