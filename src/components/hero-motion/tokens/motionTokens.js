/**
 * Hero Motion Graphics Design System — Tokens & Authentic App Palettes
 * Stage coordinate space: 680 × 480 (frameless vector canvas)
 */

export const STAGE_W = 680;
export const STAGE_H = 480;
export const STAGE_CENTER_X = STAGE_W / 2;
export const STAGE_CENTER_Y = STAGE_H / 2;

export const EASE_EXPO = [0.22, 1, 0.36, 1];
export const EASE_QUART = [0.25, 1, 0.5, 1];
export const EASE_IN_OUT = [0.45, 0, 0.55, 1];

export const SPRING_TILT = {
  type: "spring",
  stiffness: 140,
  damping: 20,
  mass: 0.85,
};

export const TRANSITION_SCENE = {
  duration: 0.44,
  ease: EASE_EXPO,
};

export const FONT_DISPLAY = "'Bricolage Grotesque', 'Onest', sans-serif";
export const FONT_SANS = "'Onest', 'Poppins', sans-serif";
export const FONT_MONO = "'JetBrains Mono', monospace";

/**
 * Exact surface & accent tokens extracted from real project screenshots
 * inside /public/projects/ so each motion graphic mirrors production UI.
 */
export const PALETTES = {
  gistex: {
    canvas: "#F4F7FC",
    surface: "#FFFFFF",
    sidebar: "#0B63E5",
    sidebarActive: "#2B7FFF",
    border: "#CBD5E1",
    borderBlue: "#93C5FD",
    textPrimary: "#0F172A",
    textMuted: "#64748B",
    accentBlue: "#0B63E5",
    accentSoft: "#EBF3FF",
    pieMint: "#99F6E4",
    pieSky: "#93C5FD",
    good: "#10B981",
    reject: "#EF4444",
    amber: "#F59E0B",
    excel: "#16A34A",
  },
  devtools: {
    canvas: "#0A0D14",
    sidebar: "#080B11",
    surface: "#111622",
    surfaceAlt: "#161C2C",
    border: "#1E293B",
    borderActive: "#10B981",
    textPrimary: "#F4F4F6",
    textMuted: "#94A3B8",
    emerald: "#10B981",
    emeraldSoft: "#0D281F",
    amber: "#F59E0B",
    purple: "#A855F7",
    cyan: "#38BDF8",
    rose: "#F43F5E",
    statusBar: "#0B1612",
  },
  coffee: {
    bezel: "#181B24",
    bezelStroke: "#475569",
    cream: "#F9F6F0",
    surface: "#FFFFFF",
    border: "#E6DDD2",
    espresso: "#5C3A21",
    espressoDeep: "#332B25",
    roast: "#8B5E34",
    gold: "#ECA400",
    goldSoft: "#FEF3C7",
    emerald: "#10B981",
    textMuted: "#7C6A5B",
  },
  growth: {
    bezel: "#181B24",
    bezelStroke: "#475569",
    bgStart: "#FFF0E5",
    bgMid: "#F3E7FC",
    bgEnd: "#EAF4FF",
    card: "#FFFFFF",
    royal: "#2563EB",
    royalDark: "#1D4ED8",
    royalSoft: "#DBEAFE",
    orange: "#F59E0B",
    orangeSoft: "#FFEDD5",
    green: "#22C55E",
    greenSoft: "#DCFCE7",
    purple: "#8B5CF6",
    purpleSoft: "#F3E8FF",
    pink: "#EC4899",
    pinkSoft: "#FCE7F3",
    textPrimary: "#1E293B",
    textMuted: "#64748B",
  },
  agents3d: {
    floor: "#F1F5F9",
    floorGrid: "#E2E8F0",
    hud: "#0F172A",
    hudGlass: "#0F172A",
    hudBorder: "#334155",
    wall: "#FFFFFF",
    pillar: "#E2E8F0",
    desk: "#1E293B",
    tableWood: "#6B4423",
    boardCore: "#38BDF8",
    boardRing: "#A855F7",
    dev: "#3B82F6",
    finance: "#10B981",
    creative: "#F59E0B",
    exec: "#6366F1",
    sec: "#EF4444",
    ops: "#8B5CF6",
    textPrimary: "#F8FAFC",
    textMuted: "#94A3B8",
  },
  pos: {
    canvas: "#F4F6FA",
    sidebar: "#FFFFFF",
    surface: "#FFFFFF",
    border: "#E2E8F0",
    primary: "#2563EB",
    primarySoft: "#EFF6FF",
    navy: "#0F172A",
    green: "#10B981",
    greenSoft: "#ECFDF5",
    purple: "#7C3AED",
    purpleSoft: "#F5F3FF",
    cyan: "#06B6D4",
    cyanSoft: "#ECFEFF",
    amber: "#F59E0B",
    amberSoft: "#FFFBEB",
    textPrimary: "#0F172A",
    textMuted: "#64748B",
  },
  nusantara: {
    hudBg: "#090A0F",
    hudBorder: "#F59E0B",
    gold: "#F59E0B",
    goldLight: "#FDE68A",
    emerald: "#10B981",
    crimson: "#EF4444",
    textPrimary: "#F8FAFC",
    textMuted: "#CBD5E1",
  },
  novadesk: {
    canvas: "#FDFBF7",
    sidebar: "#FFFFFF",
    surface: "#FFFFFF",
    border: "#E7DFD3",
    amber: "#F59E0B",
    amberDeep: "#D97706",
    amberSoft: "#FEF3C7",
    emerald: "#10B981",
    textPrimary: "#1C1917",
    textMuted: "#78716C",
    stone: "#F5F0E6",
  },
};

export const CALLOUT_TOKENS = {
  bg: "#11131B",
  border: "rgba(255,255,255,0.16)",
  text: "#F4F4F6",
  muted: "#B4B9C7",
};
