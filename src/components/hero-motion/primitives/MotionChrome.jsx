import React from "react";
import { motion } from "framer-motion";
import { EASE_EXPO, FONT_MONO, FONT_SANS } from "../tokens/motionTokens";

/**
 * Removed dark oval puddle shadow per user request so only the
 * main Hero card/phones carry crisp, realistic studio elevation shadows.
 */
export const StageGroundShadow = () => null;

/**
 * Crisp floating desktop application window container.
 * Uses theme-aware #hmWindowShadow filter defined in HeroMotionStage <defs>.
 */
export const DesktopAppShell = ({
  x = 46,
  y = 48,
  w = 588,
  h = 356,
  rx = 16,
  fill = "#FFFFFF",
  stroke = "#FFFFFF",
  strokeOpacity = 0.22,
  strokeWidth = 1.2,
  children,
}) => (
  <g filter="url(#hmWindowShadow)">
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      fill={fill}
      stroke={stroke}
      strokeOpacity={strokeOpacity}
      strokeWidth={strokeWidth}
    />
    {children}
  </g>
);

/**
 * Hardware-grade Titanium Smartphone chassis with Dynamic Island,
 * status bar, side buttons, home indicator, and subtle screen sheen.
 */
export const TitaniumPhoneFrame = ({
  x = 0,
  y = 0,
  w = 212,
  h = 382,
  rx = 34,
  screenBg = "#F9F6F0",
  bezelFill = "#151821",
  bezelStroke = "#4B5563",
  accentStroke = null,
  statusDark = true,
  clipId,
  transform,
  children,
}) => {
  const inset = 7;
  const sw = w - inset * 2;
  const sh = h - inset * 2;
  const srx = rx - 7;
  const statusColor = statusDark ? "#1E293B" : "#F8FAFC";
  const islandW = Math.round(w * 0.30);
  const islandX = (w - islandW) / 2;

  return (
    <g transform={transform} filter="url(#hmPhoneShadow)">
      {clipId && (
        <defs>
          <clipPath id={clipId}>
            <rect x={inset} y={inset} width={sw} height={sh} rx={srx} />
          </clipPath>
        </defs>
      )}
      {/* Side hardware buttons */}
      <rect x={-2.5} y={72} width={2.5} height={24} rx={1.2} fill="#334155" />
      <rect x={-2.5} y={108} width={2.5} height={42} rx={1.2} fill="#334155" />
      <rect x={-2.5} y={158} width={2.5} height={42} rx={1.2} fill="#334155" />
      <rect x={w} y={120} width={2.5} height={54} rx={1.2} fill="#334155" />

      {/* Outer titanium bezel */}
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={rx}
        fill={bezelFill}
        stroke={accentStroke || bezelStroke}
        strokeOpacity={accentStroke ? 0.65 : 0.7}
        strokeWidth={1.6}
      />
      {/* Inner rim */}
      <rect
        x={3}
        y={3}
        width={w - 6}
        height={h - 6}
        rx={rx - 3}
        fill="none"
        stroke="#090A0F"
        strokeWidth={2}
      />
      {/* Screen surface */}
      <rect x={inset} y={inset} width={sw} height={sh} rx={srx} fill={screenBg} />

      {/* Clipped app UI content */}
      <g clipPath={clipId ? `url(#${clipId})` : undefined}>
        {children}
        {/* Subtle diagonal glass sheen */}
        <path
          d={`M ${inset} ${inset} L ${w * 0.62} ${inset} L ${inset} ${h * 0.48} Z`}
          fill="#FFFFFF"
          fillOpacity="0.045"
          pointerEvents="none"
        />
      </g>

      {/* Status Bar */}
      <text
        x={inset + 16}
        y={inset + 16}
        fill={statusColor}
        fontSize="8.5"
        fontFamily={FONT_SANS}
        fontWeight="700"
      >
        09:41
      </text>
      {/* Dynamic Island */}
      <rect
        x={islandX}
        y={inset + 5}
        width={islandW}
        height={16}
        rx={8}
        fill="#050608"
      />
      <circle
        cx={islandX + islandW - 11}
        cy={inset + 13}
        r={2.8}
        fill="#1E293B"
      />
      {/* Signal + WiFi + Battery */}
      <g transform={`translate(${w - inset - 40}, ${inset + 8})`}>
        <rect x={0} y={5} width={2.4} height={4} rx={0.8} fill={statusColor} />
        <rect x={3.8} y={3.5} width={2.4} height={5.5} rx={0.8} fill={statusColor} />
        <rect x={7.6} y={1.8} width={2.4} height={7.2} rx={0.8} fill={statusColor} />
        <rect x={11.4} y={0.5} width={2.4} height={8.5} rx={0.8} fill={statusColor} />
        <rect
          x={18}
          y={1.2}
          width={14}
          height={7.6}
          rx={2}
          fill="none"
          stroke={statusColor}
          strokeWidth={1}
        />
        <rect x={19.6} y={2.8} width={9.5} height={4.4} rx={0.8} fill={statusColor} />
        <rect x={32.6} y={3.4} width={1.4} height={3.2} rx={0.5} fill={statusColor} />
      </g>

      {/* Home Indicator Bar */}
      <rect
        x={w / 2 - 34}
        y={h - inset - 7}
        width={68}
        height={3.2}
        rx={1.6}
        fill={statusDark ? "#1E293B" : "#F8FAFC"}
        fillOpacity={0.35}
      />
    </g>
  );
};

/**
 * Circular animated progress gauge with strokeDashoffset choreographed sweep.
 */
export const AnimatedRingProgress = ({
  cx,
  cy,
  radius = 38,
  strokeWidth = 7,
  trackColor = "#E6DDD2",
  progressColor = "#10B981",
  targetRatio = 0.75,
  startRatio = 0.15,
  duration = 0.9,
  delay = 0,
  reduced = false,
  children,
}) => {
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - targetRatio);
  const startOffset = circumference * (1 - startRatio);

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={trackColor}
        strokeWidth={strokeWidth}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={progressColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        transform={`rotate(-90 ${cx} ${cy})`}
        initial={
          reduced ? { strokeDashoffset: targetOffset } : { strokeDashoffset: startOffset }
        }
        animate={{ strokeDashoffset: targetOffset }}
        transition={reduced ? undefined : { duration, delay, ease: EASE_EXPO }}
      />
      {children}
    </g>
  );
};

/**
 * Smooth animated line + translucent area gradient chart with live endpoint dot.
 */
export const AnimatedAreaCurve = ({
  linePath,
  areaPath,
  strokeColor = "#10B981",
  gradId,
  endX,
  endY,
  strokeWidth = 2.4,
  duration = 1.2,
  delay = 0.05,
  reduced = false,
  fillTopOpacity = 0.28,
}) => (
  <g>
    <defs>
      <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={strokeColor} stopOpacity={fillTopOpacity} />
        <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
      </linearGradient>
    </defs>
    {areaPath && (
      <motion.path
        d={areaPath}
        fill={`url(#${gradId})`}
        initial={reduced ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduced ? undefined : { duration: 0.7, delay: delay + 0.1 }}
      />
    )}
    <motion.path
      d={linePath}
      fill="none"
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={reduced ? { pathLength: 1 } : { pathLength: 0.12 }}
      animate={{ pathLength: 1 }}
      transition={reduced ? undefined : { duration, delay, ease: EASE_EXPO }}
    />
    {typeof endX === "number" && typeof endY === "number" && (
      <g>
        <circle cx={endX} cy={endY} r={3.4} fill={strokeColor} stroke="#FFFFFF" strokeWidth="1" />
      </g>
    )}
  </g>
);

/**
 * Expanding concentric ripple ring for live RFID scans, radar pings, or click pulses.
 */
export const AnimatedScanRipple = ({
  cx,
  cy,
  color = "#10B981",
  maxR = 16,
  duration = 1.6,
  delay = 0,
  reduced = false,
}) => {
  if (reduced) {
    return <circle cx={cx} cy={cy} r={4} fill={color} />;
  }
  return (
    <g>
      <motion.circle
        cx={cx}
        cy={cy}
        r={maxR * 0.35}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        initial={{ scale: 0.5, opacity: 0.85 }}
        animate={{ scale: 2.3, opacity: 0 }}
        transition={{ duration, delay, repeat: Infinity, ease: "easeOut" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      <circle cx={cx} cy={cy} r={3.6} fill={color} />
    </g>
  );
};

/**
 * Step-synced vector pointer cursor that moves cleanly to the active target control
 * and emits an expanding tap ripple right when a UI mutation occurs.
 */
export const ChoreographedCursor = ({
  x,
  y,
  target = null,
  clickKey = 0,
  accent = "#F59E0B",
  reduced = false,
}) => {
  if (reduced) return null;
  const cx = target ? target.x : x;
  const cy = target ? target.y : y;
  if (typeof cx !== "number" || typeof cy !== "number") return null;

  return (
    <g pointerEvents="none">
      {/* Expanding click ripple emitted on every target beat change */}
      <motion.circle
        key={`ripple-${clickKey}-${cx}-${cy}`}
        cx={cx}
        cy={cy}
        r={8}
        fill={accent}
        fillOpacity={0.2}
        stroke={accent}
        strokeWidth="1.8"
        initial={{ scale: 0.35, opacity: 0.95 }}
        animate={{ scale: 2.1, opacity: 0 }}
        transition={{ duration: 0.55, delay: 0.36, ease: "easeOut" }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      <motion.g
        initial={false}
        animate={{ x: cx, y: cy }}
        transition={{ duration: 0.42, ease: EASE_EXPO }}
      >
        <path
          d="M 0 0 L 0 15.5 L 4.2 11.8 L 7.2 18 L 9.8 16.8 L 6.8 10.6 L 12 10.6 Z"
          fill="#FFFFFF"
          stroke="#090A0F"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </motion.g>
    </g>
  );
};

/**
 * Crisp Obsidian Telemetry Callout Chip orbiting the active mockup.
 * Zero heavy drop shadow so Light Mode stays ultra clean.
 */
export const FloatingCalloutChip = ({
  x,
  y,
  w = 156,
  h = 40,
  label,
  sublabel,
  accent = "#10B981",
  floatOffset = 0,
  duration = 3.2,
  delay = 0,
  reduced = false,
}) => (
  <motion.g
    initial={reduced ? { opacity: 1, y } : { opacity: 0, y: y + 8 }}
    animate={
      reduced || floatOffset === 0
        ? { opacity: 1, y }
        : { opacity: 1, y: [y - floatOffset, y + floatOffset, y - floatOffset] }
    }
    transition={
      reduced || floatOffset === 0
        ? { duration: 0.35, delay, ease: EASE_EXPO }
        : {
            opacity: { duration: 0.35, delay },
            y: { duration, delay, repeat: Infinity, ease: "easeInOut" },
          }
    }
  >
    <rect
      x={x}
      y={0}
      width={w}
      height={h}
      rx={10}
      fill="#11131B"
      stroke="rgba(255,255,255,0.16)"
      strokeWidth={1}
    />
    <circle cx={x + 15} cy={h / 2} r={3.6} fill={accent} />
    <text
      x={x + 25}
      y={sublabel ? h / 2 - 2 : h / 2 + 3.2}
      fill="#F4F4F6"
      fontSize="8.8"
      fontFamily={FONT_MONO}
      fontWeight="700"
    >
      {label}
    </text>
    {sublabel && (
      <text
        x={x + 25}
        y={h / 2 + 9.5}
        fill="#B4B9C7"
        fontSize="7.8"
        fontFamily={FONT_SANS}
        fontWeight="500"
      >
        {sublabel}
      </text>
    )}
  </motion.g>
);
