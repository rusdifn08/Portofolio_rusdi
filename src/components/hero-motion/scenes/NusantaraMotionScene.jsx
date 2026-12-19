import React from "react";
import { motion } from "framer-motion";
import {
  FONT_DISPLAY,
  FONT_MONO,
  FONT_SANS,
  PALETTES,
} from "../tokens/motionTokens";
import {
  AnimatedScanRipple,
  ChoreographedCursor,
  DesktopAppShell,
  FloatingCalloutChip,
} from "../primitives/MotionChrome";
import {
  FloatingRewardBadge,
  useMotionBeats,
} from "../primitives/useMotionBeats";
import { CompassRoseIcon } from "../primitives/AppIcons";

const C = PALETTES.nusantara;

const HOTBAR_SLOTS = [
  { key: "1", label: "Karung" },
  { key: "2", label: "Sodor" },
  { key: "3", label: "Umpet" },
  { key: "4", label: "Gasing" },
];

const CURSOR_TARGETS = [
  { x: 444, y: 365 }, // Beat 0: hovering slot 1 Karung
  { x: 444, y: 365 }, // Beat 1: clicking Karung -> switches to Balap Karung race!
  { x: 492, y: 365 }, // Beat 2: Finish line -> #1 JUARA +200 PTS!
];

const NusantaraMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const winX = 48;
  const winY = 56;
  const winW = 584;
  const winH = 346;

  const isRace = beat >= 1;
  const isWin = beat === 2;
  const imgHref = isRace
    ? "/projects/nusantara-play/02-balap-karung.webp"
    : "/projects/nusantara-play/01-alun-alun-openworld.webp";
  const rankText = beat === 0 ? "Rank #3" : beat === 1 ? "Rank #2" : "Rank #1 JUARA";
  const ptsText = beat === 0 ? "1,250 PTS" : beat === 1 ? "1,310 PTS" : "1,450 PTS";
  const questTitle = isRace ? "Balap Karung 17 Agustus" : "Alun-Alun Pendopo Hub";
  const questSub = isWin
    ? "Finish! Arena 3/3 selesai ✓"
    : isRace
    ? "Melompat ke garis finish!"
    : "Pilih arena mini-game · 2/3";

  return (
    <g>
      <DesktopAppShell x={winX} y={winY} w={winW} h={winH} rx={16} fill="#090A0F" stroke={C.gold} strokeOpacity={0.55} strokeWidth={1.5}>
        <defs>
          <clipPath id="nusantaraViewportClip">
            <rect x={winX} y={winY} width={winW} height={winH} rx={16} />
          </clipPath>
          <linearGradient id="nusBottomScrim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090A0F" stopOpacity="0" />
            <stop offset="100%" stopColor="#090A0F" stopOpacity="0.84" />
          </linearGradient>
          <linearGradient id="nusTopScrim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090A0F" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#090A0F" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g clipPath="url(#nusantaraViewportClip)">
          {/* Clean Stylized Godot 4 Indie 3D Game Render (Swaps Hub -> Balap Karung Race!) */}
          <motion.image
            key={imgHref}
            href={imgHref}
            x={winX - 10}
            y={winY - 8}
            width={winW + 20}
            height={winH + 16}
            preserveAspectRatio="xMidYMid slice"
            initial={reduced ? { opacity: 1 } : { opacity: 0.4, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            style={{ transformOrigin: `${winX + winW / 2}px ${winY + winH / 2}px` }}
          />

          <rect x={winX} y={winY} width={winW} height={66} fill="url(#nusTopScrim)" />
          <rect x={winX} y={winY + winH - 110} width={winW} height={110} fill="url(#nusBottomScrim)" />

          {/* Top-Left Live Server + Rank Telemetry */}
          <rect x={winX + 12} y={winY + 12} width={206} height={24} rx={12} fill={C.hudBg} fillOpacity={0.88} stroke={C.gold} strokeOpacity={0.55} />
          <circle cx={winX + 24} cy={winY + 24} r={3} fill={C.emerald} />
          <text x={winX + 33} y={winY + 27} fill={C.goldLight} fontSize="6.4" fontFamily={FONT_MONO} fontWeight="700">
            GODOT 4 · {rankText} · {ptsText}
          </text>

          {/* Top-Center Compass */}
          <rect x={winX + 230} y={winY + 12} width={136} height={22} rx={11} fill={C.hudBg} fillOpacity={0.78} stroke="#FFFFFF" strokeOpacity={0.2} />
          {[
            { x: 254, l: "NW" },
            { x: 282, l: "N" },
            { x: 310, l: "NE" },
            { x: 338, l: "E" },
          ].map((dir) => (
            <text key={dir.l} x={winX + dir.x} y={winY + 25.5} textAnchor="middle" fill={dir.l === "N" ? C.gold : "#CBD5E1"} fontSize="6.8" fontFamily={FONT_MONO} fontWeight="700">
              {dir.l}
            </text>
          ))}

          {/* Top-Right Minimap */}
          <circle cx={winX + winW - 44} cy={winY + 46} r={30} fill={C.hudBg} fillOpacity={0.86} stroke={C.gold} strokeOpacity={0.65} strokeWidth="1.4" />
          <circle cx={winX + winW - 44} cy={winY + 46} r={20} fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeDasharray="3 3" />
          <AnimatedScanRipple cx={winX + winW - 44} cy={winY + 46} color={C.gold} maxR={8} reduced={reduced} />
          <CompassRoseIcon x={winX + winW - 53} y={winY + 78} size={18} color={C.gold} />

          {/* Bottom-Left Quest Card */}
          <rect x={winX + 14} y={winY + winH - 74} width={212} height={58} rx={11} fill={C.hudBg} fillOpacity={0.9} stroke={isWin ? C.emerald : C.gold} strokeOpacity={0.55} />
          <rect x={winX + 24} y={winY + winH - 64} width={6} height={6} rx={3} fill={isWin ? C.emerald : C.crimson} />
          <text x={winX + 35} y={winY + winH - 58.5} fill={C.goldLight} fontSize="6.8" fontFamily={FONT_MONO} fontWeight="700">
            FESTIVAL 17 AGUSTUS
          </text>
          <text x={winX + 24} y={winY + winH - 43} fill="#FFFFFF" fontSize="9.8" fontFamily={FONT_DISPLAY} fontWeight="700">
            {questTitle}
          </text>
          <text x={winX + 24} y={winY + winH - 29} fill={isWin ? "#6EE7B7" : "#CBD5E1"} fontSize="6.5" fontFamily={FONT_SANS}>
            {questSub}
          </text>
          <rect x={winX + 152} y={winY + winH - 34} width={62} height={6} rx={3} fill="#1E293B" />
          <motion.rect
            x={winX + 152}
            y={winY + winH - 34}
            width={62}
            height={6}
            rx={3}
            fill={isWin ? C.emerald : C.gold}
            initial={false}
            animate={{ scaleX: isWin ? 1 : isRace ? 0.78 : 0.62 }}
            style={{ transformOrigin: `${winX + 152}px ${winY + winH - 31}px` }}
          />

          {/* Bottom-Right Stamina (scaleX) & Interactive Hotbar */}
          <rect x={winX + winW - 224} y={winY + winH - 74} width={210} height={58} rx={11} fill={C.hudBg} fillOpacity={0.9} stroke="#FFFFFF" strokeOpacity={0.2} />
          <text x={winX + winW - 212} y={winY + winH - 58} fill="#CBD5E1" fontSize="6.2" fontFamily={FONT_MONO} fontWeight="700">
            STAMINA
          </text>
          <rect x={winX + winW - 172} y={winY + winH - 64} width={144} height={6} rx={3} fill="#1E293B" />
          <motion.rect
            x={winX + winW - 172}
            y={winY + winH - 64}
            width={144}
            height={6}
            rx={3}
            fill={C.emerald}
            initial={false}
            animate={{ scaleX: beat === 0 ? 0.9 : beat === 1 ? 0.72 : 0.96 }}
            transition={{ duration: 0.45 }}
            style={{ transformOrigin: `${winX + winW - 172}px ${winY + winH - 61}px` }}
          />
          {HOTBAR_SLOTS.map((slot, i) => {
            const sx = winX + winW - 212 + i * 48;
            const sy = winY + winH - 50;
            const active = i === 0;
            return (
              <g key={slot.key}>
                <rect x={sx} y={sy} width={42} height={26} rx={6} fill={active ? "#78350F" : "#111827"} stroke={active ? C.gold : "#334155"} strokeWidth={active ? "1.3" : "0.9"} />
                <text x={sx + 5} y={sy + 9} fill="#94A3B8" fontSize="5.4" fontFamily={FONT_MONO}>
                  {slot.key}
                </text>
                <text x={sx + 21} y={sy + 19.5} textAnchor="middle" fill={active ? C.goldLight : "#E2E8F0"} fontSize="6.6" fontFamily={FONT_SANS} fontWeight="700">
                  {slot.label}
                </text>
              </g>
            );
          })}

          <FloatingRewardBadge x={278} y={118} w={122} label="LOMBA MULAI · GO!" bg="#F59E0B" textColor="#090A0F" triggerKey={`go-${tick}-${beat}`} show={beat === 1} reduced={reduced} />
          <FloatingRewardBadge x={282} y={118} w={116} label="#1 JUARA +200 PTS" bg="#10B981" textColor="#FFFFFF" triggerKey={`win-${tick}-${beat}`} show={isWin} reduced={reduced} />

          <ChoreographedCursor target={CURSOR_TARGETS[beat]} clickKey={tick} accent={C.gold} reduced={reduced} />
        </g>
      </DesktopAppShell>

      <FloatingCalloutChip x={22} y={24} w={170} label="GODOT 4 STYLIZED 3D" sublabel="Click Karung → Play Race" accent="#F59E0B" reduced={reduced} />
      <FloatingCalloutChip x={494} y={386} w={164} label="RUST UDP · 20Hz SYNC" sublabel="Authoritative Multiplayer" accent="#10B981" delay={0.2} reduced={reduced} />
    </g>
  );
};

export default NusantaraMotionScene;
