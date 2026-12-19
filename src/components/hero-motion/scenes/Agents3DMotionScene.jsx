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
  AnimatedScanRipple,
  ChoreographedCursor,
  DesktopAppShell,
  FloatingCalloutChip,
} from "../primitives/MotionChrome";
import {
  FloatingRewardBadge,
  useMotionBeats,
} from "../primitives/useMotionBeats";
import { ShieldLockIcon } from "../primitives/AppIcons";

const C = PALETTES.agents3d;

const AGENTS = [
  { name: "Alex Rivera", x: 118, y: 158, color: C.dev, desk: true },
  { name: "Elena Rostova", x: 266, y: 158, color: C.finance, desk: true },
  { name: "Maya Lin", x: 398, y: 158, color: C.creative, desk: true },
  { name: "Jordan Blake", x: 468, y: 158, color: C.creative, desk: true },
  { name: "Marcus Vance", x: 528, y: 146, color: C.sec, desk: false },
  { name: "Chloe Bennet", x: 230, y: 248, color: C.exec, desk: true },
  { name: "Lucas Silva", x: 472, y: 214, color: C.creative, desk: true },
];

const RADAR_DOTS = [
  { x: 540, y: 312, c: C.dev },
  { x: 552, y: 312, c: C.dev },
  { x: 564, y: 312, c: C.finance },
  { x: 584, y: 312, c: C.creative },
  { x: 594, y: 312, c: C.creative },
  { x: 604, y: 304, c: C.sec },
  { x: 568, y: 334, c: C.exec },
  { x: 596, y: 332, c: C.ops },
];

const CURSOR_TARGETS = [
  { x: 566, y: 84 }, // Beat 0: hovering + Dispatch
  { x: 588, y: 84 }, // Beat 1: clicking + Dispatch -> Liam walks to Boardroom!
  { x: 534, y: 84 }, // Beat 2: clicking SecOps -> Vault sweep verified!
];

const Agents3DMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const winX = 48;
  const winY = 56;
  const winW = 584;
  const winH = 346;

  const dispatched = beat >= 1;
  const secSweep = beat === 2;
  const logCount = beat === 0 ? "5" : beat === 1 ? "6" : "7";

  const liamPos =
    beat === 0
      ? { x: 194, y: 158 }
      : beat === 1
      ? { x: 294, y: 226 }
      : { x: 340, y: 266 };

  const activityLogs =
    beat === 0
      ? [
          { name: "Marcus Vance", time: "18.50.56", msg: "Incident eradicated. Vault locked.", cmd: null, color: C.finance },
          { name: "Liam O'Connor", time: "18.50.54", msg: "Executing micro-sandbox policy:", cmd: ">_ k8s.apply_network_policy", color: C.dev },
          { name: "Marcus Vance", time: "18.50.53", msg: "OWASP ASI05 alert mitigated:", cmd: ">_ sec.emergency_lockdown", color: C.sec },
        ]
      : beat === 1
      ? [
          { name: "Liam O'Connor", time: "18.51.02", msg: "Dispatched to Boardroom:", cmd: ">_ deploy.canary_rollout --ok", color: C.dev },
          { name: "Marcus Vance", time: "18.50.56", msg: "Incident eradicated. Vault locked.", cmd: null, color: C.finance },
          { name: "Liam O'Connor", time: "18.50.54", msg: "Executing micro-sandbox policy:", cmd: ">_ k8s.apply_network_policy", color: C.dev },
        ]
      : [
          { name: "Marcus Vance", time: "18.51.08", msg: "Vault verified · 0 threats ✓", cmd: ">_ sec.audit_complete --pass", color: C.finance },
          { name: "Liam O'Connor", time: "18.51.02", msg: "Dispatched to Boardroom:", cmd: ">_ deploy.canary_rollout --ok", color: C.dev },
          { name: "Marcus Vance", time: "18.50.56", msg: "Incident eradicated. Vault locked.", cmd: null, color: C.finance },
        ];

  return (
    <g>
      <DesktopAppShell
        x={winX}
        y={winY}
        w={winW}
        h={winH}
        rx={16}
        fill={C.floor}
        stroke={secSweep ? C.sec : "#38BDF8"}
        strokeOpacity={0.38}
        strokeWidth={1.2}
      >
        <defs>
          <clipPath id="agents3dClip">
            <rect x={winX} y={winY} width={winW} height={winH} rx={16} />
          </clipPath>
        </defs>

        <g clipPath="url(#agents3dClip)">
          <rect x={winX} y={winY} width={winW} height={74} fill="#1E293B" />
          {[68, 96, 130, 174, 212, 260, 310, 358, 412, 466, 514, 560, 594].map((bx, i) => (
            <rect key={bx} x={bx} y={winY + 30 + (i % 3) * 8} width={22} height={46} fill="#334155" fillOpacity={0.65} />
          ))}

          <rect x={winX} y={winY + 62} width={winW} height={winH - 62} fill={C.floor} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`gv-${i}`} x1={winX + i * 52} y1={winY + 62} x2={winX + i * 52} y2={winY + winH} stroke={C.floorGrid} strokeWidth="0.9" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`gh-${i}`} x1={winX} y1={winY + 96 + i * 44} x2={winX + winW} y2={winY + 96 + i * 44} stroke={C.floorGrid} strokeWidth="0.9" />
          ))}

          {[552, 574, 596].map((rx) => (
            <g key={rx}>
              <rect x={rx} y={120} width={17} height={46} rx={2} fill="#0F172A" stroke="#334155" />
              <circle cx={rx + 4} cy={130} r={1.6} fill="#10B981" />
              <circle cx={rx + 4} cy={137} r={1.6} fill="#38BDF8" />
              <circle cx={rx + 4} cy={144} r={1.6} fill="#F59E0B" />
            </g>
          ))}
          <line x1={520} y1={182} x2={624} y2={182} stroke={C.sec} strokeWidth="2.4" strokeOpacity="0.8" />

          <rect x={128} y={208} width={104} height={15} rx={3} fill="#0F172A" />
          <text x={180} y={218} textAnchor="middle" fill="#60A5FA" fontSize="5.8" fontFamily={FONT_MONO} fontWeight="700">
            DEV-02 · SOFTWARE BAY
          </text>
          <rect x={374} y={216} width={108} height={15} rx={3} fill="#0F172A" />
          <text x={428} y={226} textAnchor="middle" fill="#FBBF24" fontSize="5.8" fontFamily={FONT_MONO} fontWeight="700">
            CREATIVE &amp; GROWTH
          </text>

          {/* Central Circular Boardroom Table */}
          <circle cx={340} cy={312} r={66} fill={C.tableWood} stroke="#451A03" strokeWidth="2" />
          <circle cx={340} cy={312} r={42} fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <motion.circle
            cx={340}
            cy={312}
            r={22}
            fill="none"
            stroke={secSweep ? C.sec : C.boardCore}
            strokeWidth="2.4"
            strokeDasharray="8 5"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={reduced ? undefined : { duration: 10, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "340px 312px" }}
          />
          <circle cx={340} cy={312} r={14} fill="#090A0F" stroke={secSweep ? C.sec : C.boardRing} strokeWidth="2" />
          <AnimatedScanRipple cx={340} cy={312} color={secSweep ? C.sec : C.boardCore} maxR={14} reduced={reduced} />

          {/* A* Pathfinding Route */}
          <path d="M 194 176 L 194 236 L 340 236 L 340 290 L 528 168" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="5 4" />

          {/* Static Agents */}
          {AGENTS.map((a) => (
            <g key={a.name}>
              {a.desk && (
                <g>
                  <rect x={a.x - 16} y={a.y - 4} width={32} height={14} rx={2} fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.9" />
                  <rect x={a.x - 12} y={a.y - 2} width={10} height={6} rx={1} fill="#0F172A" />
                  <rect x={a.x + 2} y={a.y - 2} width={10} height={6} rx={1} fill="#0F172A" />
                </g>
              )}
              <circle cx={a.x} cy={a.y + 14} r={10} fill={a.color} fillOpacity={0.22} stroke={a.color} strokeWidth="1.2" />
              <circle cx={a.x} cy={a.y + 10} r={4.5} fill="#FDBA74" />
              <rect x={a.x - 5} y={a.y + 14} width={10} height={8} rx={3} fill={a.color} />
              <rect x={a.x - 28} y={a.y - 18} width={56} height={12} rx={3} fill="#0F172A" stroke={a.color} strokeWidth="0.7" />
              <circle cx={a.x - 22} cy={a.y - 12} r={2} fill="#10B981" />
              <text x={a.x + 2} y={a.y - 9.8} textAnchor="middle" fill="#F8FAFC" fontSize="5.2" fontFamily={FONT_MONO} fontWeight="700">
                {a.name.split(" ")[0].toUpperCase()}
              </text>
            </g>
          ))}

          {/* Moving Dispatched Agent (Liam O'Connor walks from Dev Bay -> Boardroom!) */}
          <motion.g
            initial={false}
            animate={{ x: liamPos.x, y: liamPos.y }}
            transition={reduced ? undefined : { duration: 0.75, ease: EASE_EXPO }}
          >
            <circle cx={0} cy={14} r={11} fill={C.dev} fillOpacity={0.3} stroke={C.dev} strokeWidth="1.6" />
            <circle cx={0} cy={10} r={4.5} fill="#FDBA74" />
            <rect x={-5} y={14} width={10} height={8} rx={3} fill={C.dev} />
            <rect x={-28} y={-18} width={56} height={12} rx={3} fill="#0F172A" stroke={dispatched ? "#10B981" : C.dev} strokeWidth="0.9" />
            <circle cx={-22} cy={-12} r={2} fill="#10B981" />
            <text x={2} y={-9.8} textAnchor="middle" fill="#F8FAFC" fontSize="5.2" fontFamily={FONT_MONO} fontWeight="700">
              {dispatched ? "LIAM →" : "LIAM"}
            </text>
          </motion.g>

          {/* Top Dark Navy Command HUD */}
          <rect x={winX + 10} y={winY + 10} width={winW - 20} height={36} rx={10} fill={C.hud} fillOpacity={0.94} stroke={C.hudBorder} strokeWidth="1" />
          <rect x={winX + 18} y={winY + 17} width={22} height={22} rx={6} fill="#2563EB" />
          <text x={winX + 29} y={winY + 31} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">
            AI
          </text>
          <text x={winX + 46} y={winY + 26} fill={C.textPrimary} fontSize="8" fontFamily={FONT_DISPLAY} fontWeight="700">
            AGENT WORKSPACE
          </text>
          <circle cx={winX + 49} cy={winY + 36} r={2.2} fill="#10B981" />
          <text x={winX + 55} y={winY + 38.5} fill="#94A3B8" fontSize="5.8" fontFamily={FONT_MONO}>
            Real-Time · 16/16 Active
          </text>
          {["Overview", "Boardroom", "Dev Bay", "Creative"].map((tab, i) => (
            <g key={tab}>
              <rect x={winX + 188 + i * 54} y={winY + 18} width={50} height={20} rx={6} fill={i === 0 ? "#1E293B" : "transparent"} stroke={i === 0 ? "#475569" : "transparent"} />
              <text x={winX + 213 + i * 54} y={winY + 30.5} textAnchor="middle" fill={i === 0 ? "#FFFFFF" : "#94A3B8"} fontSize="6.4" fontFamily={FONT_SANS} fontWeight={i === 0 ? "700" : "500"}>
                {tab}
              </text>
            </g>
          ))}
          <rect x={winX + 414} y={winY + 18} width={44} height={20} rx={6} fill="#1E293B" stroke="#334155" />
          <text x={winX + 436} y={winY + 30.5} textAnchor="middle" fill="#38BDF8" fontSize="6.4" fontWeight="700">
            ▶ Sprint
          </text>
          {/* Interactive SecOps Button */}
          <rect x={winX + 464} y={winY + 18} width={44} height={20} rx={6} fill={secSweep ? "#DC2626" : "#450A0A"} stroke="#EF4444" strokeOpacity="0.8" />
          <ShieldLockIcon x={winX + 470} y={winY + 23} size={10} color={secSweep ? "#FFFFFF" : "#F87171"} />
          <text x={winX + 492} y={winY + 30.5} textAnchor="middle" fill={secSweep ? "#FFFFFF" : "#FCA5A5"} fontSize="6.2" fontWeight="700">
            SecOps
          </text>
          {/* Interactive + Dispatch Button */}
          <rect x={winX + 514} y={winY + 18} width={52} height={20} rx={6} fill={beat === 1 ? "#1D4ED8" : "#2563EB"} stroke={beat === 1 ? "#93C5FD" : "none"} />
          <text x={winX + 540} y={winY + 30.5} textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="700">
            {beat === 1 ? "Dispatched" : "+ Dispatch"}
          </text>

          {/* Activity Stream */}
          <rect x={winX + 10} y={winY + 178} width={168} height={134} rx={10} fill={C.hud} fillOpacity={0.94} stroke={C.hudBorder} strokeWidth="1" />
          <text x={winX + 20} y={winY + 194} fill={C.textPrimary} fontSize="7" fontFamily={FONT_MONO} fontWeight="700">
            &gt;_ ACTIVITY STREAM
          </text>
          <rect x={winX + 108} y={winY + 185} width={14} height={12} rx={6} fill="#1E293B" />
          <text x={winX + 115} y={winY + 193.5} textAnchor="middle" fill={C.textPrimary} fontSize="6" fontFamily={FONT_MONO}>
            {logCount}
          </text>
          <circle cx={winX + 132} cy={winY + 191} r={2.2} fill="#10B981" />
          <text x={winX + 138} y={winY + 193.5} fill="#10B981" fontSize="5.8" fontFamily={FONT_MONO} fontWeight="700">
            LIVE
          </text>
          {activityLogs.map((log, i) => {
            const ly = winY + 204 + i * 34;
            return (
              <motion.g
                key={`${log.name}-${log.time}-${beat}`}
                initial={i === 0 && !reduced ? { opacity: 0, y: -4 } : undefined}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <rect x={winX + 18} y={ly} width={152} height={29} rx={6} fill="#172033" stroke={log.color} strokeOpacity="0.45" strokeWidth="0.7" />
                <circle cx={winX + 26} cy={ly + 9} r={2.4} fill={log.color} />
                <text x={winX + 32} y={ly + 11} fill={log.color} fontSize="6" fontFamily={FONT_SANS} fontWeight="700">
                  {log.name}
                </text>
                <text x={winX + 164} y={ly + 11} textAnchor="end" fill="#64748B" fontSize="5.2" fontFamily={FONT_MONO}>
                  {log.time}
                </text>
                <text x={winX + 24} y={ly + 21.5} fill={log.cmd ? "#93C5FD" : "#CBD5E1"} fontSize="5.5" fontFamily={FONT_MONO}>
                  {log.cmd || log.msg}
                </text>
              </motion.g>
            );
          })}

          {/* Office Radar */}
          <rect x={winX + 478} y={winY + 236} width={96} height={76} rx={10} fill={C.hud} fillOpacity={0.94} stroke={secSweep ? C.sec : C.hudBorder} strokeWidth="1" />
          <text x={winX + 488} y={winY + 249} fill={secSweep ? "#F87171" : "#38BDF8"} fontSize="6" fontFamily={FONT_MONO} fontWeight="700">
            {secSweep ? "▸ SWEEP ACTIVE" : "▸ OFFICE RADAR"}
          </text>
          <rect x={winX + 486} y={winY + 256} width={80} height={48} rx={4} fill="#070B14" stroke="#1E293B" />
          {secSweep && <AnimatedScanRipple cx={winX + 526} cy={winY + 280} color={C.sec} maxR={16} reduced={reduced} />}
          {RADAR_DOTS.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={2.4} fill={d.c} />
          ))}

          {/* Bottom Dock */}
          <rect x={winX + 96} y={winY + 318} width={392} height={22} rx={11} fill={C.hud} fillOpacity={0.96} stroke={C.hudBorder} />
          {[
            { l: "All 16", c: "#F8FAFC" },
            { l: "Executive 3", c: "#818CF8" },
            { l: "Dev Bay 5", c: "#60A5FA" },
            { l: "Finance 3", c: "#34D399" },
            { l: "Creative 3", c: "#FBBF24" },
          ].map((p, i) => (
            <text key={p.l} x={winX + 126 + i * 58} y={winY + 331.5} textAnchor="middle" fill={p.c} fontSize="6.1" fontFamily={FONT_MONO} fontWeight="700">
              ● {p.l}
            </text>
          ))}
          <rect x={winX + 402} y={winY + 321} width={82} height={16} rx={8} fill="#1D4ED8" />
          <text x={winX + 443} y={winY + 331.5} textAnchor="middle" fill="#FFFFFF" fontSize="6" fontFamily={FONT_SANS} fontWeight="700">
            Walk Mode (3D)
          </text>

          <FloatingRewardBadge x={436} y={108} w={118} label="Dispatched → Liam" bg="#2563EB" textColor="#FFFFFF" triggerKey={`disp-${tick}-${beat}`} show={beat === 1} reduced={reduced} />
          <FloatingRewardBadge x={438} y={108} w={116} label="Vault Verified ✓" bg="#10B981" textColor="#FFFFFF" triggerKey={`sec-${tick}-${beat}`} show={secSweep} reduced={reduced} />

          <ChoreographedCursor target={CURSOR_TARGETS[beat]} clickKey={tick} accent={secSweep ? C.sec : "#38BDF8"} reduced={reduced} />
        </g>
      </DesktopAppShell>

      <FloatingCalloutChip x={22} y={24} w={168} label="THREE.JS · WEBGL2" sublabel="Click Dispatch → A* Move" accent="#F59E0B" reduced={reduced} />
      <FloatingCalloutChip x={494} y={386} w={164} label="A* PATHFINDING · 60 FPS" sublabel="Real-Time Multi-Agent Sync" accent="#38BDF8" delay={0.2} reduced={reduced} />
    </g>
  );
};

export default Agents3DMotionScene;
