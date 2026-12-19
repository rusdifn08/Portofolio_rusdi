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
import {
  GarmentCheckIcon,
  GarmentRejectIcon,
  GarmentReworkIcon,
  RfidWaveIcon,
  SewingMachineIcon,
} from "../primitives/AppIcons";

const C = PALETTES.gistex;

const SPEC_CELLS = [
  { x: 300, y: 148, w: 86, label: "WO", value: "186808" },
  { x: 392, y: 148, w: 86, label: "Style", value: "1128733" },
  { x: 484, y: 148, w: 82, label: "Size", value: "-" },
  { x: 300, y: 184, w: 86, label: "Buyer", value: "HEXAPOLE LTD" },
  { x: 392, y: 184, w: 86, label: "Item", value: "STORM JACKET" },
  { x: 484, y: 184, w: 82, label: "Color", value: "-" },
];

const CURSOR_TARGETS = [
  { x: 432, y: 112 }, // Beat 0: hovering CHECKING RFID
  { x: 434, y: 80 },  // Beat 1: clicking CHECKING RFID -> +12 EPC scan
  { x: 604, y: 128 }, // Beat 2: clicking XL Excel export button
];

const renderQcIcon = (type, x, y) => {
  switch (type) {
    case "reject":
      return <GarmentRejectIcon x={x} y={y} size={20} color="#64748B" />;
    case "rework":
      return <GarmentReworkIcon x={x} y={y} size={20} color="#64748B" />;
    case "sewing":
      return <SewingMachineIcon x={x} y={y} size={20} color="#64748B" />;
    default:
      return <GarmentCheckIcon x={x} y={y} size={20} color="#64748B" />;
  }
};

const GistexMotionScene = ({ reduced = false }) => {
  const { beat, tick } = useMotionBeats(3, 1950, reduced);

  const winX = 52;
  const winY = 58;
  const winW = 576;
  const winH = 342;

  const sewingOutput = beat === 0 ? "310" : beat === 1 ? "322" : "327";
  const goodQc = beat === 0 ? "267" : beat === 1 ? "279" : "284";
  const goodPqc = beat === 0 ? "251" : beat === 1 ? "263" : "268";
  const scanning = beat === 1;
  const exported = beat === 2;

  const qcRowTop = [
    { label: "REJECT QC", value: "6", type: "reject", color: "#0B63E5" },
    { label: "REWORK QC", value: "19", type: "rework", color: "#0B63E5" },
    { label: "WIRA QC", value: "18", type: "sewing", color: "#0B63E5" },
    { label: "GOOD QC", value: goodQc, type: "check", color: "#0B63E5", live: true },
  ];

  const qcRowBottom = [
    { label: "REJECT PQC", value: "3", type: "reject", color: "#0B63E5" },
    { label: "REWORK PQC", value: "10", type: "rework", color: "#0B63E5" },
    { label: "WIRA PQC", value: "18", type: "sewing", color: "#0B63E5" },
    { label: "GOOD PQC", value: goodPqc, type: "check", color: "#0B63E5", live: true },
  ];

  return (
    <g>
      <DesktopAppShell
        x={winX}
        y={winY}
        w={winW}
        h={winH}
        rx={16}
        fill={C.canvas}
        stroke="#FFFFFF"
        strokeOpacity={0.38}
        strokeWidth={1.3}
      >
        <defs>
          <clipPath id="gistexWindowClip">
            <rect x={winX} y={winY} width={winW} height={winH} rx={16} />
          </clipPath>
        </defs>

        <g clipPath="url(#gistexWindowClip)">
          {/* Royal Blue Left Sidebar */}
          <rect x={winX} y={winY} width={44} height={winH} fill={C.sidebar} />
          <circle cx={winX + 22} cy={winY + 24} r={12} fill="#FFFFFF" />
          <path
            d={`M ${winX + 18} ${winY + 28} Q ${winX + 20} ${winY + 17} ${winX + 26} ${winY + 18} Q ${winX + 26} ${winY + 28} ${winX + 18} ${winY + 28} Z`}
            fill="#F59E0B"
          />
          <path
            d={`M ${winX + 22} ${winY + 27} Q ${winX + 17} ${winY + 22} ${winX + 16} ${winY + 18} Q ${winX + 22} ${winY + 19} ${winX + 22} ${winY + 27} Z`}
            fill="#10B981"
          />
          <g transform={`translate(${winX + 14}, ${winY + 56})`}>
            <path
              d="M2 8 L8 3 L14 8 V14 H10 V10 H6 V14 H2 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.8"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>
          <rect
            x={winX + 6}
            y={winY + 84}
            width={32}
            height={30}
            rx={8}
            fill="#FFFFFF"
            fillOpacity={0.22}
            stroke="#93C5FD"
            strokeOpacity={0.65}
            strokeWidth={1}
          />
          <RfidWaveIcon x={winX + 14} y={winY + 91} size={16} color="#FFFFFF" />

          {/* Top Header Bar */}
          <rect x={winX + 44} y={winY} width={winW - 44} height={42} fill={C.surface} />
          <line x1={winX + 44} y1={winY + 42} x2={winX + winW} y2={winY + 42} stroke="#E2E8F0" strokeWidth="1" />
          <g transform={`translate(${winX + 56}, ${winY + 16})`} stroke="#475569" strokeWidth="1.5" strokeLinecap="round">
            <line x1="0" y1="1" x2="11" y2="1" />
            <line x1="0" y1="5" x2="11" y2="5" />
            <line x1="0" y1="9" x2="11" y2="9" />
          </g>
          <circle cx={winX + 82} cy={winY + 21} r={8} fill="none" stroke="#F59E0B" strokeWidth="1.5" />
          <text x={winX + 82} y={winY + 24} textAnchor="middle" fill="#F59E0B" fontSize="6" fontFamily={FONT_DISPLAY} fontWeight="700">
            GG
          </text>
          <text x={winX + 98} y={winY + 25} fill={C.textPrimary} fontSize="11.5" fontFamily={FONT_DISPLAY} fontWeight="700">
            Gistex Command Center
          </text>

          {/* Interactive CHECKING RFID Pill */}
          <rect
            x={winX + 332}
            y={winY + 9}
            width={106}
            height={24}
            rx={12}
            fill={scanning ? "#DBEAFE" : C.accentSoft}
            stroke={scanning ? C.accentBlue : C.borderBlue}
            strokeWidth={scanning ? "1.4" : "0.9"}
          />
          <RfidWaveIcon x={winX + 340} y={winY + 14} size={13} color={C.accentBlue} />
          <text x={winX + 357} y={winY + 24.5} fill={C.accentBlue} fontSize="8.2" fontFamily={FONT_MONO} fontWeight="700">
            {scanning ? "SCANNING +12" : "CHECKING RFID"}
          </text>

          <text x={winX + 452} y={winY + 19} fill={C.textPrimary} fontSize="7" fontFamily={FONT_SANS} fontWeight="700">
            HI, RUSDI FADLI N.
          </text>
          <text x={winX + 452} y={winY + 29} fill={C.textMuted} fontSize="6.5" fontFamily={FONT_MONO}>
            ROBOTIC · CLN
          </text>

          {/* Panel 1: Distribusi Data Pie Chart */}
          <rect x={106} y={112} width={92} height={116} rx={10} fill={C.surface} stroke={C.borderBlue} strokeWidth="1" />
          <circle cx={117} cy={125} r={5} fill="#E0F2FE" />
          <text x={126} y={128} fill={C.textPrimary} fontSize="8.5" fontFamily={FONT_SANS} fontWeight="700">
            Distribusi Data
          </text>
          <motion.g
            animate={{ rotate: beat * 24 }}
            transition={reduced ? undefined : { duration: 0.65, ease: EASE_EXPO }}
            style={{ transformOrigin: "152px 176px" }}
          >
            <circle cx={152} cy={176} r={28} fill={C.pieSky} />
            <path d="M 152 176 L 152 148 A 28 28 0 0 1 180 176 Z" fill={C.pieMint} />
            <path d="M 152 176 L 124 176 A 28 28 0 0 1 152 148 Z" fill="#A7F3D0" />
            <line x1={124} y1={176} x2={180} y2={176} stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1={152} y1={176} x2={180} y2={181} stroke="#FFFFFF" strokeWidth="1.2" />
          </motion.g>

          {/* Panel 2: Sewing Output (LIVE MUTATION) */}
          <rect
            x={206}
            y={112}
            width={80}
            height={116}
            rx={10}
            fill={scanning ? "#EFF6FF" : C.surface}
            stroke={scanning ? C.accentBlue : C.borderBlue}
            strokeWidth={scanning ? "1.4" : "1"}
          />
          <SewingMachineIcon x={236} y={122} size={20} color="#64748B" />
          <text x={246} y={152} textAnchor="middle" fill={C.textPrimary} fontSize="7.6" fontFamily={FONT_SANS} fontWeight="700">
            Sewing Output
          </text>
          <motion.text
            key={sewingOutput}
            x={246}
            y={184}
            textAnchor="middle"
            fill={C.accentBlue}
            fontSize="24"
            fontFamily={FONT_DISPLAY}
            fontWeight="700"
            initial={reduced ? undefined : { y: -4, opacity: 0.45 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            {sewingOutput}
          </motion.text>
          <rect x={219} y={197} width={54} height={16} rx={8} fill="#F1F5F9" stroke="#E2E8F0" />
          <text x={246} y={208} textAnchor="middle" fill={C.textMuted} fontSize="7" fontFamily={FONT_MONO} fontWeight="600">
            Target: 520
          </text>

          {/* Panel 3: Data Line 1 + 6 Spec Cells */}
          <rect x={294} y={112} width={278} height={116} rx={10} fill={C.surface} stroke={C.borderBlue} strokeWidth="1" />
          <text x={304} y={131} fill={C.textPrimary} fontSize="9.5" fontFamily={FONT_DISPLAY} fontWeight="700">
            Data Line 1
          </text>
          <rect x={386} y={120} width={54} height={17} rx={4} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
          <text x={413} y={131.5} textAnchor="middle" fill="#475569" fontSize="6.5" fontFamily={FONT_MONO}>
            12/18/2026
          </text>
          <rect x={445} y={120} width={54} height={17} rx={4} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
          <text x={472} y={131.5} textAnchor="middle" fill="#475569" fontSize="6.5" fontFamily={FONT_MONO}>
            12/18/2026
          </text>
          <rect x={504} y={120} width={17} height={17} rx={4} fill={C.accentBlue} />
          <circle cx={512} cy={127.5} r={3.2} fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1={514.5} y1={130} x2={516.8} y2={132.2} stroke="#FFFFFF" strokeWidth="1.2" />
          <rect x={524} y={120} width={17} height={17} rx={4} fill="#EFF6FF" stroke={C.borderBlue} strokeWidth="0.8" />
          <path d="M529 125h7l-2.8 3.6v3.2l-1.4-.9v-2.3z" fill={C.accentBlue} />
          {/* Interactive XL Excel Button */}
          <rect
            x={544}
            y={120}
            width={20}
            height={17}
            rx={4}
            fill={exported ? C.excel : "#DCFCE7"}
            stroke={exported ? "#15803D" : "#86EFAC"}
            strokeWidth={exported ? "1.3" : "0.8"}
          />
          <text
            x={554}
            y={131.5}
            textAnchor="middle"
            fill={exported ? "#FFFFFF" : C.excel}
            fontSize="7"
            fontFamily={FONT_MONO}
            fontWeight="700"
          >
            {exported ? "✓" : "XL"}
          </text>

          {SPEC_CELLS.map((cell) => (
            <g key={cell.label}>
              <rect x={cell.x} y={cell.y} width={cell.w} height={30} rx={6} fill="#FFFFFF" stroke={C.borderBlue} strokeWidth="0.9" />
              <text x={cell.x + cell.w / 2} y={cell.y + 11.5} textAnchor="middle" fill={C.textPrimary} fontSize="6.8" fontFamily={FONT_SANS} fontWeight="700">
                {cell.label}
              </text>
              <text x={cell.x + cell.w / 2} y={cell.y + 23.5} textAnchor="middle" fill={C.accentBlue} fontSize="7" fontFamily={FONT_MONO} fontWeight="700">
                {cell.value}
              </text>
            </g>
          ))}

          {/* Row 1: QC Cards */}
          {qcRowTop.map((card, i) => {
            const x = 106 + i * 119;
            const y = 238;
            return (
              <g key={card.label}>
                <rect
                  x={x}
                  y={y}
                  width={110}
                  height={68}
                  rx={10}
                  fill={card.live && scanning ? "#ECFDF5" : C.surface}
                  stroke={card.live ? "#10B981" : C.borderBlue}
                  strokeWidth={card.live ? "1.35" : "1"}
                />
                {renderQcIcon(card.type, x + 45, y + 6)}
                <text x={x + 55} y={y + 35} textAnchor="middle" fill={C.textPrimary} fontSize="7.4" fontFamily={FONT_SANS} fontWeight="800">
                  {card.label}
                </text>
                <motion.text
                  key={`${card.label}-${card.value}`}
                  x={x + 55}
                  y={y + 57}
                  textAnchor="middle"
                  fill={card.color}
                  fontSize="19"
                  fontFamily={FONT_DISPLAY}
                  fontWeight="700"
                  initial={card.live && !reduced ? { y: -3, opacity: 0.45 } : undefined}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {card.value}
                </motion.text>
                {card.live && <AnimatedScanRipple cx={x + 98} cy={y + 11} color={C.good} maxR={8} reduced={reduced} />}
              </g>
            );
          })}

          {/* Row 2: PQC Cards */}
          {qcRowBottom.map((card, i) => {
            const x = 106 + i * 119;
            const y = 315;
            return (
              <g key={card.label}>
                <rect
                  x={x}
                  y={y}
                  width={110}
                  height={68}
                  rx={10}
                  fill={card.live && scanning ? "#ECFDF5" : C.surface}
                  stroke={card.live ? "#6EE7B7" : C.borderBlue}
                  strokeWidth="1"
                />
                {renderQcIcon(card.type, x + 45, y + 6)}
                <text x={x + 55} y={y + 35} textAnchor="middle" fill={C.textPrimary} fontSize="7.4" fontFamily={FONT_SANS} fontWeight="800">
                  {card.label}
                </text>
                <motion.text
                  key={`${card.label}-${card.value}`}
                  x={x + 55}
                  y={y + 57}
                  textAnchor="middle"
                  fill={card.color}
                  fontSize="19"
                  fontFamily={FONT_DISPLAY}
                  fontWeight="700"
                  initial={card.live && !reduced ? { y: -3, opacity: 0.45 } : undefined}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {card.value}
                </motion.text>
              </g>
            );
          })}

          {/* Floating Confirmation Badges */}
          <FloatingRewardBadge
            x={476}
            y={224}
            w={90}
            label="+12 EPC Tags"
            bg="#0B63E5"
            textColor="#FFFFFF"
            triggerKey={`epc-${tick}-${beat}`}
            show={scanning}
            reduced={reduced}
          />
          <FloatingRewardBadge
            x={434}
            y={104}
            w={136}
            label="Line1_QC.xlsx ✓"
            bg="#10B981"
            textColor="#FFFFFF"
            triggerKey={`xl-${tick}-${beat}`}
            show={exported}
            reduced={reduced}
          />

          <ChoreographedCursor
            target={CURSOR_TARGETS[beat]}
            clickKey={tick}
            accent={exported ? C.excel : C.accentBlue}
            reduced={reduced}
          />
        </g>
      </DesktopAppShell>

      <FloatingCalloutChip
        x={22}
        y={26}
        w={176}
        label="MQTT · CLN / MJL / MJL2"
        sublabel="Live Industrial Telemetry"
        accent="#10B981"
        reduced={reduced}
      />
      <FloatingCalloutChip
        x={494}
        y={384}
        w={168}
        label={`OUTPUT ${sewingOutput} · QC ${goodQc}`}
        sublabel="Click RFID → Live Count"
        accent="#0B63E5"
        delay={0.2}
        reduced={reduced}
      />
    </g>
  );
};

export default GistexMotionScene;
