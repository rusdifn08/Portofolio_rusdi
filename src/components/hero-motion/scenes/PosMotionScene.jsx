import React from "react";
import { motion } from "framer-motion";
import {
  FONT_DISPLAY,
  FONT_MONO,
  FONT_SANS,
  PALETTES,
} from "../tokens/motionTokens";
import {
  AnimatedAreaCurve,
  ChoreographedCursor,
  DesktopAppShell,
  FloatingCalloutChip,
} from "../primitives/MotionChrome";
import {
  FloatingRewardBadge,
  useMotionBeats,
} from "../primitives/useMotionBeats";
import { StarburstLogoIcon, WifiSyncIcon } from "../primitives/AppIcons";

const C = PALETTES.pos;

const NAV_ITEMS = [
  { label: "Ringkasan", badge: null },
  { label: "Kasir", badge: "POS" },
  { label: "Inventori", badge: null },
  { label: "Laporan", badge: null },
  { label: "WiFi Sync Hub", badge: "LAN" },
  { label: "Pelanggan", badge: null },
  { label: "Promosi", badge: null },
  { label: "Karyawan", badge: null },
];

const CHART_POINTS = [
  { x: 206, y: 344, t: "08:00" },
  { x: 274, y: 320, t: "10:00" },
  { x: 344, y: 330, t: "12:00" },
  { x: 412, y: 306, t: "14:00" },
  { x: 482, y: 298, t: "16:00" },
  { x: 548, y: 276, t: "18:00" },
  { x: 604, y: 268, t: "21:00" },
];

const CURSOR_TARGETS = [
  { x: 102, y: 174 }, // Beat 0: hovering Kasir POS
  { x: 102, y: 174 }, // Beat 1: QRIS transaction received (+Rp 185k!)
  { x: 378, y: 132 }, // Beat 2: clicking 7 Hari Terakhir period filter!
];

const PosMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const winX = 48;
  const winY = 56;
  const winW = 584;
  const winH = 346;

  const isWeek = beat === 2;
  const isSale = beat === 1;

  const kpiCards = [
    {
      title: isWeek ? "Omzet 7 hari" : "Omzet hari ini",
      value: isWeek ? "Rp 84.92M" : isSale ? "Rp 12.66M" : "Rp 12.48M",
      delta: isWeek ? "+22,1%" : isSale ? "+19,8%" : "+18,4%",
      bg: C.primarySoft,
      color: C.primary,
      pillBg: C.greenSoft,
      pillText: "#059669",
    },
    {
      title: "Total transaksi",
      value: isWeek ? "1.640 tx" : isSale ? "249 tx" : "248 tx",
      delta: isWeek ? "+16,4%" : "+12,8%",
      bg: C.purpleSoft,
      color: C.purple,
      pillBg: C.greenSoft,
      pillText: "#059669",
    },
    {
      title: "Produk terjual",
      value: isWeek ? "8.412" : isSale ? "1.289" : "1.284",
      delta: "+8,2%",
      bg: C.cyanSoft,
      color: C.cyan,
      pillBg: C.greenSoft,
      pillText: "#059669",
    },
    {
      title: "Stok menipis",
      value: "12 item",
      delta: "Restock",
      bg: C.amberSoft,
      color: C.amber,
      pillBg: C.amberSoft,
      pillText: "#D97706",
    },
  ];

  return (
    <g>
      <DesktopAppShell x={winX} y={winY} w={winW} h={winH} rx={16} fill={C.canvas} stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={1.3}>
        <defs>
          <clipPath id="posWinClip">
            <rect x={winX} y={winY} width={winW} height={winH} rx={16} />
          </clipPath>
        </defs>

        <g clipPath="url(#posWinClip)">
          <rect x={winX} y={winY} width={128} height={winH} fill={C.sidebar} />
          <line x1={winX + 128} y1={winY} x2={winX + 128} y2={winY + winH} stroke={C.border} />

          <rect x={winX + 10} y={winY + 12} width={22} height={22} rx={6} fill={C.navy} />
          <StarburstLogoIcon x={winX + 12} y={winY + 14} size={18} />
          <text x={winX + 37} y={winY + 25} fill={C.navy} fontSize="8.2" fontFamily={FONT_DISPLAY} fontWeight="700">
            SUPERNOVA
          </text>
          <rect x={winX + 86} y={winY + 17} width={22} height={11} rx={3} fill={C.primary} />
          <text x={winX + 97} y={winY + 25} textAnchor="middle" fill="#FFFFFF" fontSize="6" fontFamily={FONT_MONO} fontWeight="700">
            POS
          </text>

          <rect x={winX + 10} y={winY + 42} width={108} height={20} rx={6} fill="#F8FAFC" stroke={C.border} />
          <circle cx={winX + 19} cy={winY + 52} r={2.5} fill={C.green} />
          <text x={winX + 26} y={winY + 54.5} fill={C.textPrimary} fontSize="6.4" fontFamily={FONT_SANS} fontWeight="600">
            Supernova Mart &amp; Resto
          </text>

          {NAV_ITEMS.map((item, i) => {
            const ny = winY + 86 + i * 24;
            const active = isSale ? item.label === "Kasir" : item.label === "Ringkasan";
            return (
              <g key={item.label}>
                {active && (
                  <>
                    <rect x={winX + 8} y={ny} width={112} height={20} rx={7} fill={C.primarySoft} stroke="#BFDBFE" />
                    <rect x={winX + 10} y={ny + 4} width={2.5} height={12} rx={1.2} fill={C.primary} />
                  </>
                )}
                <circle cx={winX + 22} cy={ny + 10} r={4} fill={active ? C.primary : "#CBD5E1"} />
                <text x={winX + 32} y={ny + 12.5} fill={active ? C.primary : C.textMuted} fontSize="7.4" fontFamily={FONT_SANS} fontWeight={active ? "700" : "500"}>
                  {item.label}
                </text>
                {item.badge && (
                  <g>
                    <rect x={winX + 94} y={ny + 4} width={22} height={12} rx={4} fill={item.badge === "LAN" ? C.purpleSoft : C.greenSoft} />
                    <text x={winX + 105} y={ny + 12} textAnchor="middle" fill={item.badge === "LAN" ? C.purple : "#059669"} fontSize="5.4" fontFamily={FONT_MONO} fontWeight="700">
                      {item.badge}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          <rect x={winX + 8} y={winY + winH - 54} width={112} height={44} rx={10} fill={C.navy} />
          <circle cx={winX + 25} cy={winY + winH - 36} r={10} fill={C.primary} />
          <text x={winX + 25} y={winY + winH - 33} textAnchor="middle" fill="#FFFFFF" fontSize="7" fontFamily={FONT_DISPLAY} fontWeight="700">
            AP
          </text>
          <text x={winX + 40} y={winY + winH - 38} fill="#FFFFFF" fontSize="7" fontFamily={FONT_SANS} fontWeight="700">
            Andi Pratama
          </text>
          <text x={winX + 40} y={winY + winH - 29} fill="#94A3B8" fontSize="5.5" fontFamily={FONT_SANS}>
            Head Cashier · Supv.
          </text>

          <rect x={winX + 140} y={winY + 12} width={432} height={46} rx={12} fill={C.surface} stroke={C.border} />
          <rect x={winX + 150} y={winY + 21} width={28} height={28} rx={8} fill={C.purpleSoft} />
          <text x={winX + 186} y={winY + 32} fill={C.textPrimary} fontSize="11.5" fontFamily={FONT_DISPLAY} fontWeight="700">
            Ringkasan bisnis
          </text>
          <text x={winX + 186} y={winY + 45} fill={C.textMuted} fontSize="7" fontFamily={FONT_SANS}>
            {isWeek ? "Performa agregat 7 hari terakhir · LAN Synced" : "Selamat pagi, Andi. Performa toko real-time"}
          </text>
          <rect x={winX + 494} y={winY + 24} width={68} height={21} rx={10.5} fill={C.greenSoft} stroke="#A7F3D0" />
          <WifiSyncIcon x={winX + 502} y={winY + 29} size={11} color="#059669" />
          <text x={winX + 516} y={winY + 37.5} fill="#059669" fontSize="6.5" fontFamily={FONT_SANS} fontWeight="700">
            Offline siap
          </text>

          {/* Interactive Period Pills */}
          <text x={winX + 142} y={winY + 79} fill={C.textMuted} fontSize="7" fontFamily={FONT_SANS}>
            Periode:
          </text>
          {["Hari Ini", "Kemarin", "7 Hari Terakhir", "Bulan Ini", "Tahun Ini"].map((p, i) => {
            const px = winX + 178 + i * 62;
            const active = isWeek ? i === 2 : i === 0;
            return (
              <g key={p}>
                <rect x={px} y={winY + 67} width={56} height={18} rx={9} fill={active ? C.primary : C.surface} stroke={active ? C.primary : C.border} />
                <text x={px + 28} y={winY + 78.5} textAnchor="middle" fill={active ? "#FFFFFF" : C.textMuted} fontSize="6.2" fontFamily={FONT_SANS} fontWeight={active ? "700" : "500"}>
                  {p}
                </text>
              </g>
            );
          })}

          {/* 4 Live KPI Cards */}
          {kpiCards.map((kpi, i) => {
            const kx = winX + 140 + i * 110;
            const ky = winY + 94;
            return (
              <g key={kpi.title}>
                <rect x={kx} y={ky} width={102} height={68} rx={11} fill={isSale && i === 0 ? "#EFF6FF" : C.surface} stroke={isSale && i === 0 ? C.primary : C.border} />
                <rect x={kx + 9} y={ky + 9} width={22} height={22} rx={6} fill={kpi.bg} />
                <circle cx={kx + 20} cy={ky + 20} r={5} fill={kpi.color} />
                <rect x={kx + 56} y={ky + 12} width={38} height={14} rx={7} fill={kpi.pillBg} />
                <text x={kx + 75} y={ky + 21.5} textAnchor="middle" fill={kpi.pillText} fontSize="6" fontFamily={FONT_MONO} fontWeight="700">
                  {kpi.delta}
                </text>
                <text x={kx + 10} y={ky + 43} fill={C.textMuted} fontSize="6.4" fontFamily={FONT_SANS}>
                  {kpi.title}
                </text>
                <motion.text
                  key={`${kpi.title}-${kpi.value}`}
                  x={kx + 10}
                  y={ky + 59}
                  fill={C.textPrimary}
                  fontSize="11.5"
                  fontFamily={FONT_DISPLAY}
                  fontWeight="700"
                  initial={reduced ? undefined : { opacity: 0.45 }}
                  animate={{ opacity: 1 }}
                >
                  {kpi.value}
                </motion.text>
              </g>
            );
          })}

          {/* Live Curve */}
          <rect x={winX + 140} y={winY + 172} width={432} height={160} rx={12} fill={C.surface} stroke={C.border} />
          <rect x={winX + 150} y={winY + 183} width={2.8} height={18} rx={1.4} fill={C.primary} />
          <text x={winX + 158} y={winY + 193} fill={C.textPrimary} fontSize="9.5" fontFamily={FONT_DISPLAY} fontWeight="700">
            Performa penjualan
          </text>
          <text x={winX + 158} y={winY + 203} fill={C.textMuted} fontSize="6.4" fontFamily={FONT_SANS}>
            {isWeek ? "Tren agregat 7 hari terakhir" : "Omzet grafik tren (Hari Ini · LAN Synchronized)"}
          </text>
          <AnimatedAreaCurve
            gradId={`posSalesGrad-${beat}`}
            linePath={
              isWeek
                ? "M 206 340 C 242 318, 260 304, 290 296 C 340 282, 380 302, 424 278 C 470 264, 520 260, 604 252"
                : "M 206 344 C 236 332, 248 320, 274 320 C 304 320, 316 330, 344 330 C 374 330, 386 306, 412 306 C 442 306, 456 298, 482 298 C 512 298, 524 276, 548 276 C 574 276, 588 268, 604 268"
            }
            areaPath={
              isWeek
                ? "M 206 340 C 242 318, 260 304, 290 296 C 340 282, 380 302, 424 278 C 470 264, 520 260, 604 252 L 604 352 L 206 352 Z"
                : "M 206 344 C 236 332, 248 320, 274 320 C 304 320, 316 330, 344 330 C 374 330, 386 306, 412 306 C 442 306, 456 298, 482 298 C 512 298, 524 276, 548 276 C 574 276, 588 268, 604 268 L 604 352 L 206 352 Z"
            }
            strokeColor={C.primary}
            strokeWidth={2.6}
            endX={604}
            endY={isWeek ? 252 : 268}
            fillTopOpacity={0.22}
            reduced={reduced}
          />
          {CHART_POINTS.map((pt) => (
            <text key={pt.t} x={pt.x} y={368} textAnchor="middle" fill={C.textMuted} fontSize="6.4" fontFamily={FONT_MONO}>
              {pt.t}
            </text>
          ))}

          <FloatingRewardBadge
            x={196}
            y={144}
            w={108}
            label="+Rp 185k QRIS ✓"
            bg="#10B981"
            textColor="#FFFFFF"
            triggerKey={`qris-${tick}-${beat}`}
            show={isSale}
            reduced={reduced}
          />
          <ChoreographedCursor target={CURSOR_TARGETS[beat]} clickKey={tick} accent={C.primary} reduced={reduced} />
        </g>
      </DesktopAppShell>

      <FloatingCalloutChip x={22} y={24} w={168} label="OFFLINE-FIRST ERP" sublabel="Click POS → Live QRIS" accent="#10B981" reduced={reduced} />
      <FloatingCalloutChip x={494} y={386} w={166} label="WIFI LAN SYNC HUB" sublabel="Multi-Device Local Sync" accent="#2563EB" delay={0.2} reduced={reduced} />
    </g>
  );
};

export default PosMotionScene;
