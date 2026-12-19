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
  AnimatedAreaCurve,
  AnimatedRingProgress,
  ChoreographedCursor,
  DesktopAppShell,
  FloatingCalloutChip,
} from "../primitives/MotionChrome";
import {
  FloatingRewardBadge,
  useMotionBeats,
} from "../primitives/useMotionBeats";
import { StarburstLogoIcon } from "../primitives/AppIcons";

const C = PALETTES.devtools;

const SIDEBAR_GROUPS = [
  {
    header: "UTAMA",
    items: [
      { label: "Workspace", dot: "#10B981" },
      { label: "Analitik", dot: "#10B981" },
      { label: "Dev Toolkit", dot: "#38BDF8" },
      { label: "Load Lab", dot: "#F59E0B" },
    ],
  },
  {
    header: "MONITOR",
    items: [
      { label: "Dashboard", dot: "#A855F7" },
      { label: "Pohon Proses", dot: "#38BDF8" },
      { label: "Hot Ranking", dot: "#F43F5E" },
    ],
  },
  {
    header: "JARINGAN",
    items: [{ label: "Port Radar", dot: "#10B981" }],
  },
  {
    header: "ANALISIS",
    items: [
      { label: "Stack Classifier", dot: "#A855F7" },
      { label: "Budget Meter", dot: "#F59E0B" },
      { label: "Leak Watchdog", dot: "#10B981" },
    ],
  },
];

const CURSOR_TARGETS = [
  { x: 108, y: 140 }, // Beat 0: hovering Analitik
  { x: 108, y: 178 }, // Beat 1: clicking Load Lab -> CPU spike benchmark!
  { x: 108, y: 140 }, // Beat 2: clicking Analitik -> 0 Leaks verified!
];

const DevToolsMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const winX = 48;
  const winY = 56;
  const winW = 584;
  const winH = 346;

  const isLoadTest = beat === 1;
  const cpuVal = beat === 0 ? "18.4%" : beat === 1 ? "34.6%" : "14.2%";
  const cpuPeak = beat === 1 ? "41.8%" : "31.2%";
  const sampel = beat === 0 ? "60" : beat === 1 ? "64" : "68";
  const ringRatio = beat === 0 ? 0.62 : beat === 1 ? 0.86 : 0.48;
  const activeMenu = isLoadTest ? "Load Lab" : "Analitik";

  const kpiRow = [
    { label: "CPU TOTAL", value: cpuVal, color: isLoadTest ? C.amber : C.emerald },
    { label: "MEMORY TOTAL", value: isLoadTest ? "4.6 GB" : "4.2 GB", color: C.amber },
    { label: "SUB-PROSES", value: isLoadTest ? "18" : "12", color: C.purple },
    { label: "TERMINAL", value: "3", color: C.amber },
    { label: "PORT LISTEN", value: "5", color: C.cyan },
    { label: "SAMPEL DVR", value: sampel, color: C.textPrimary },
  ];

  const roleBars = [
    { name: "Rust / Axum", pct: isLoadTest ? 0.68 : 0.42, label: isLoadTest ? "68%" : "42%", color: C.emerald },
    { name: "Vite / React", pct: 0.31, label: "31%", color: C.amber },
    { name: "Node / LSP", pct: 0.27, label: "27%", color: C.cyan },
  ];

  let sidebarCursorY = winY + 56;

  return (
    <g>
      <DesktopAppShell
        x={winX}
        y={winY}
        w={winW}
        h={winH}
        rx={15}
        fill={C.canvas}
        stroke={isLoadTest ? C.amber : C.emerald}
        strokeOpacity={0.4}
        strokeWidth={1.3}
      >
        <defs>
          <clipPath id="devToolsClip">
            <rect x={winX} y={winY} width={winW} height={winH} rx={15} />
          </clipPath>
        </defs>

        <g clipPath="url(#devToolsClip)">
          {/* Left Categorized Sidebar */}
          <rect x={winX} y={winY} width={118} height={winH - 22} fill={C.sidebar} />
          <line x1={winX + 118} y1={winY} x2={winX + 118} y2={winY + winH - 22} stroke={C.border} strokeWidth="1" />

          <StarburstLogoIcon x={winX + 10} y={winY + 12} size={22} />
          <text x={winX + 36} y={winY + 21} fill={C.amber} fontSize="8.5" fontFamily={FONT_DISPLAY} fontWeight="700" letterSpacing="1.2">
            SUPERNOVA
          </text>
          <text x={winX + 36} y={winY + 31} fill={C.textMuted} fontSize="6.5" fontFamily={FONT_MONO}>
            DEVELOPER TOOLS
          </text>

          {SIDEBAR_GROUPS.map((group) => {
            const headerY = sidebarCursorY;
            sidebarCursorY += 11;
            const renderedItems = group.items.map((item) => {
              const iy = sidebarCursorY;
              const active = item.label === activeMenu;
              sidebarCursorY += 18.5;
              return (
                <g key={item.label}>
                  {active && (
                    <rect
                      x={winX + 7}
                      y={iy - 9}
                      width={104}
                      height={16.5}
                      rx={5}
                      fill={isLoadTest ? "#2A1F0B" : C.emeraldSoft}
                      stroke={isLoadTest ? C.amber : C.emerald}
                      strokeOpacity="0.7"
                      strokeWidth="0.9"
                    />
                  )}
                  <circle cx={winX + 17} cy={iy - 0.5} r={2.5} fill={item.dot} />
                  <text
                    x={winX + 25}
                    y={iy + 2.5}
                    fill={active ? C.textPrimary : C.textMuted}
                    fontSize="7.4"
                    fontFamily={FONT_SANS}
                    fontWeight={active ? "700" : "500"}
                  >
                    {item.label}
                  </text>
                </g>
              );
            });
            sidebarCursorY += 7;
            return (
              <g key={group.header}>
                <text x={winX + 12} y={headerY} fill="#64748B" fontSize="6.2" fontFamily={FONT_MONO} fontWeight="700" letterSpacing="0.8">
                  {group.header}
                </text>
                {renderedItems}
              </g>
            );
          })}

          {/* Bottom Mini Radial Dial */}
          <rect x={winX + 8} y={winY + winH - 72} width={102} height={42} rx={8} fill="#101520" stroke={C.border} strokeWidth="0.9" />
          <AnimatedRingProgress
            cx={winX + 59}
            cy={winY + winH - 51}
            radius={14}
            strokeWidth={3}
            trackColor="#1E293B"
            progressColor={isLoadTest ? C.amber : C.emerald}
            targetRatio={ringRatio}
            startRatio={0.28}
            reduced={reduced}
          >
            <text x={winX + 59} y={winY + winH - 48.5} textAnchor="middle" fill={isLoadTest ? C.amber : C.emerald} fontSize="6.6" fontFamily={FONT_MONO} fontWeight="700">
              {cpuVal}
            </text>
          </AnimatedRingProgress>

          {/* Top Telemetry Strip */}
          <rect x={winX + 118} y={winY} width={winW - 118} height={28} fill="#0D121C" />
          <line x1={winX + 118} y1={winY + 28} x2={winX + winW} y2={winY + 28} stroke={C.border} strokeWidth="1" />
          <text x={winX + 130} y={winY + 17.5} fill={C.textPrimary} fontSize="8" fontFamily={FONT_SANS} fontWeight="700">
            {activeMenu}
          </text>
          {[
            { x: 180, label: `CPU ${cpuVal}`, c: isLoadTest ? C.amber : C.emerald },
            { x: 234, label: "Core 2.4 / 16t", c: C.cyan },
            { x: 302, label: isLoadTest ? "RAM 4.6 GB" : "RAM 4.2 GB", c: C.amber },
            { x: 358, label: "Term 3", c: C.purple },
          ].map((pill) => (
            <g key={pill.label}>
              <rect x={winX + pill.x} y={winY + 7} width={pill.label.length * 4.4 + 8} height={14} rx={7} fill="#161C2C" />
              <text x={winX + pill.x + 4} y={winY + 16.5} fill={pill.c} fontSize="6.4" fontFamily={FONT_MONO} fontWeight="600">
                {pill.label}
              </text>
            </g>
          ))}

          {/* Header */}
          <text x={winX + 132} y={winY + 52} fill={C.textPrimary} fontSize="12" fontFamily={FONT_DISPLAY} fontWeight="700">
            {isLoadTest ? "Load Lab Benchmark" : "Ringkasan Performa"}
          </text>
          <text x={winX + 132} y={winY + 64} fill={C.textMuted} fontSize="7" fontFamily={FONT_SANS}>
            {isLoadTest ? "Stress test 500 req/s · Axum + SQLite WAL ring" : "Metrik real-time dari proses terminal Supernova"}
          </text>
          <circle cx={winX + 135} cy={winY + 74} r={2.5} fill={isLoadTest ? C.amber : C.emerald} />
          <text x={winX + 141} y={winY + 76.5} fill={isLoadTest ? C.amber : C.emerald} fontSize="6.6" fontFamily={FONT_MONO}>
            {isLoadTest ? "Running · 500 req/s · p99 4.2ms" : "Live · 16.24.03 · 0.8ms IPC"}
          </text>

          {/* Health 100 Card */}
          <rect x={winX + 362} y={winY + 38} width={92} height={42} rx={10} fill="#0D1F18" stroke={C.emerald} strokeOpacity="0.5" strokeWidth="1" />
          <AnimatedRingProgress
            cx={winX + 383}
            cy={winY + 59}
            radius={14}
            strokeWidth={3.5}
            trackColor="#1E293B"
            progressColor={C.emerald}
            targetRatio={isLoadTest ? 0.9 : 0.98}
            startRatio={0.4}
            reduced={reduced}
          >
            <text x={winX + 383} y={winY + 62} textAnchor="middle" fill={C.textPrimary} fontSize="8.5" fontFamily={FONT_DISPLAY} fontWeight="700">
              {isLoadTest ? "96" : "100"}
            </text>
          </AnimatedRingProgress>
          <text x={winX + 404} y={winY + 56} fill={C.textPrimary} fontSize="8.5" fontFamily={FONT_SANS} fontWeight="700">
            Sehat
          </text>
          <text x={winX + 404} y={winY + 67} fill={C.emerald} fontSize="6.6" fontFamily={FONT_MONO}>
            0 alert aktif
          </text>

          {/* 6 KPI Metric Row */}
          {kpiRow.map((k, i) => {
            const x = winX + 132 + i * 74.5;
            const y = winY + 88;
            return (
              <g key={k.label}>
                <rect x={x} y={y} width={69} height={38} rx={7} fill={C.surface} stroke={i === 0 && isLoadTest ? C.amber : C.border} strokeWidth="0.9" />
                <text x={x + 7} y={y + 13} fill={C.textMuted} fontSize="5.8" fontFamily={FONT_MONO} fontWeight="600">
                  {k.label}
                </text>
                <motion.text
                  key={`${k.label}-${k.value}`}
                  x={x + 7}
                  y={y + 29}
                  fill={k.color}
                  fontSize="11.2"
                  fontFamily={FONT_MONO}
                  fontWeight="700"
                  initial={reduced ? undefined : { opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                >
                  {k.value}
                </motion.text>
              </g>
            );
          })}

          {/* Charts */}
          <rect x={winX + 132} y={winY + 136} width={150} height={88} rx={8} fill={C.surface} stroke={C.border} strokeWidth="0.9" />
          <text x={winX + 141} y={winY + 150} fill={C.textPrimary} fontSize="7" fontFamily={FONT_MONO} fontWeight="700">
            TREN CPU
          </text>
          <AnimatedAreaCurve
            gradId={`dtCpuGrad-${beat}`}
            linePath={
              isLoadTest
                ? `M ${winX + 141} ${winY + 206} C ${winX + 165} ${winY + 188}, ${winX + 185} ${winY + 168}, ${winX + 215} ${winY + 160} S ${winX + 248} ${winY + 156}, ${winX + 272} ${winY + 158}`
                : `M ${winX + 141} ${winY + 206} C ${winX + 162} ${winY + 192}, ${winX + 175} ${winY + 172}, ${winX + 194} ${winY + 186} S ${winX + 230} ${winY + 164}, ${winX + 272} ${winY + 176}`
            }
            areaPath={
              isLoadTest
                ? `M ${winX + 141} ${winY + 206} C ${winX + 165} ${winY + 188}, ${winX + 185} ${winY + 168}, ${winX + 215} ${winY + 160} S ${winX + 248} ${winY + 156}, ${winX + 272} ${winY + 158} L ${winX + 272} ${winY + 214} L ${winX + 141} ${winY + 214} Z`
                : `M ${winX + 141} ${winY + 206} C ${winX + 162} ${winY + 192}, ${winX + 175} ${winY + 172}, ${winX + 194} ${winY + 186} S ${winX + 230} ${winY + 164}, ${winX + 272} ${winY + 176} L ${winX + 272} ${winY + 214} L ${winX + 141} ${winY + 214} Z`
            }
            strokeColor={isLoadTest ? C.amber : C.emerald}
            endX={winX + 272}
            endY={isLoadTest ? winY + 158 : winY + 176}
            reduced={reduced}
          />

          <rect x={winX + 290} y={winY + 136} width={150} height={88} rx={8} fill={C.surface} stroke={C.border} strokeWidth="0.9" />
          <text x={winX + 299} y={winY + 150} fill={C.textPrimary} fontSize="7" fontFamily={FONT_MONO} fontWeight="700">
            TREN MEMORY
          </text>
          <AnimatedAreaCurve
            gradId="dtMemGrad"
            linePath={`M ${winX + 299} ${winY + 202} C ${winX + 324} ${winY + 196}, ${winX + 344} ${winY + 186}, ${winX + 368} ${winY + 188} S ${winX + 402} ${winY + 170}, ${winX + 430} ${winY + 174}`}
            areaPath={`M ${winX + 299} ${winY + 202} C ${winX + 324} ${winY + 196}, ${winX + 344} ${winY + 186}, ${winX + 368} ${winY + 188} S ${winX + 402} ${winY + 170}, ${winX + 430} ${winY + 174} L ${winX + 430} ${winY + 214} L ${winX + 299} ${winY + 214} Z`}
            strokeColor={C.amber}
            endX={winX + 430}
            endY={winY + 174}
            reduced={reduced}
          />

          {/* Right 2x2 Mini Stats */}
          {[
            { x: 448, y: 136, label: "CPU PEAK", val: cpuPeak, c: isLoadTest ? C.amber : C.emerald },
            { x: 513, y: 136, label: "CPU AVG", val: "16.8%", c: C.textPrimary },
            { x: 448, y: 183, label: "DISK R", val: "14.2M", c: C.emerald },
            { x: 513, y: 183, label: "DISK W", val: isLoadTest ? "11.4M" : "6.8M", c: C.amber },
          ].map((m) => (
            <g key={m.label}>
              <rect x={winX + m.x} y={winY + m.y} width={60} height={41} rx={7} fill={C.surface} stroke={C.border} strokeWidth="0.9" />
              <text x={winX + m.x + 6} y={winY + m.y + 13} fill={C.textMuted} fontSize="5.6" fontFamily={FONT_MONO}>
                {m.label}
              </text>
              <text x={winX + m.x + 6} y={winY + m.y + 30} fill={m.c} fontSize="9.8" fontFamily={FONT_MONO} fontWeight="700">
                {m.val}
              </text>
            </g>
          ))}

          {/* Role Breakdown Bars (GPU scaleX) */}
          <rect x={winX + 132} y={winY + 234} width={216} height={78} rx={8} fill={C.surface} stroke={C.border} strokeWidth="0.9" />
          <text x={winX + 142} y={winY + 249} fill={C.textPrimary} fontSize="7.2" fontFamily={FONT_MONO} fontWeight="700">
            DISTRIBUSI ROLE · STACK CLASSIFIER
          </text>
          {roleBars.map((bar, idx) => {
            const by = winY + 262 + idx * 16;
            const maxW = 112;
            return (
              <g key={bar.name}>
                <text x={winX + 142} y={by + 7} fill={C.textMuted} fontSize="6.8" fontFamily={FONT_SANS}>
                  {bar.name}
                </text>
                <rect x={winX + 204} y={by + 1} width={maxW} height={7} rx={3.5} fill="#1E293B" />
                <motion.rect
                  x={winX + 204}
                  y={by + 1}
                  width={maxW}
                  height={7}
                  rx={3.5}
                  fill={bar.color}
                  initial={false}
                  animate={{ scaleX: bar.pct }}
                  transition={reduced ? undefined : { duration: 0.55, ease: EASE_EXPO }}
                  style={{ transformOrigin: `${winX + 204}px ${by + 4.5}px` }}
                />
                <text x={winX + 338} y={by + 7} textAnchor="end" fill={bar.color} fontSize="6.8" fontFamily={FONT_MONO} fontWeight="700">
                  {bar.label}
                </text>
              </g>
            );
          })}

          {/* Terminal Snapshot Panel */}
          <rect x={winX + 356} y={winY + 234} width={217} height={78} rx={8} fill="#070A0F" stroke={C.emerald} strokeOpacity="0.3" strokeWidth="0.9" />
          <text x={winX + 367} y={winY + 251} fill={C.emerald} fontSize="7" fontFamily={FONT_MONO} fontWeight="700">
            $ {isLoadTest ? "loadlab --rps 500 --verify" : "cargo tauri dev --release"}
          </text>
          <text x={winX + 367} y={winY + 266} fill={C.textMuted} fontSize="6.6" fontFamily={FONT_MONO}>
            {isLoadTest ? "[load] 500 req/s · p99 4.2ms" : "[sysinfo] 16 logical cores mapped"}
          </text>
          <text x={winX + 367} y={winY + 280} fill={C.amber} fontSize="6.6" fontFamily={FONT_MONO}>
            [sqlite] WAL 4h ring buffer active
          </text>
          <text x={winX + 367} y={winY + 294} fill={C.cyan} fontSize="6.6" fontFamily={FONT_MONO}>
            {beat === 2 ? "[ok] 0 memory leaks · WAL synced" : "[ipc] zero-copy telemetry 0.8ms"}
          </text>

          {/* Bottom Status Bar */}
          <rect x={winX} y={winY + winH - 22} width={winW} height={22} fill={C.statusBar} />
          <line x1={winX} y1={winY + winH - 22} x2={winX + winW} y2={winY + winH - 22} stroke={C.emerald} strokeOpacity="0.35" />
          <circle cx={winX + 14} cy={winY + winH - 11} r={3} fill={isLoadTest ? C.amber : C.emerald} />
          <text x={winX + 22} y={winY + winH - 8.5} fill={isLoadTest ? C.amber : C.emerald} fontSize="6.8" fontFamily={FONT_MONO} fontWeight="700">
            Browser · Terminal: 3 · CPU {cpuVal}
          </text>

          <FloatingRewardBadge
            x={396}
            y={128}
            w={104}
            label="500 req/s LIVE"
            bg="#F59E0B"
            textColor="#090A0F"
            triggerKey={`load-${tick}-${beat}`}
            show={isLoadTest}
            reduced={reduced}
          />
          <FloatingRewardBadge
            x={396}
            y={128}
            w={106}
            label="0 Leaks Verified ✓"
            bg="#10B981"
            textColor="#FFFFFF"
            triggerKey={`ok-${tick}-${beat}`}
            show={beat === 2}
            reduced={reduced}
          />

          <ChoreographedCursor
            target={CURSOR_TARGETS[beat]}
            clickKey={tick}
            accent={isLoadTest ? C.amber : C.emerald}
            reduced={reduced}
          />
        </g>
      </DesktopAppShell>

      <FloatingCalloutChip x={498} y={24} w={162} label="RUST + TAURI V2" sublabel="Native Kernel Cockpit" accent="#10B981" reduced={reduced} />
      <FloatingCalloutChip x={22} y={386} w={168} label="0.8ms IPC LATENCY" sublabel="Click Load Lab → Benchmark" accent="#F59E0B" delay={0.2} reduced={reduced} />
    </g>
  );
};

export default DevToolsMotionScene;
