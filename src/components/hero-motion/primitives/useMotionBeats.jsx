import { useState, useEffect } from "react";
import React from "react";
import { motion } from "framer-motion";
import { EASE_EXPO, FONT_MONO } from "../tokens/motionTokens";

/**
 * Lightweight 3-beat choreography timer for interactive hero app scenes.
 * Resets cleanly on scene mount; stays on beat 1 for reduced-motion users.
 */
export const useMotionBeats = (
  beatCount = 3,
  beatDurationMs = 1950,
  reduced = false
) => {
  const [beat, setBeat] = useState(reduced ? 1 : 0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) {
      setBeat(1);
      return undefined;
    }
    setBeat(0);
    setTick(0);
    const id = setInterval(() => {
      setBeat((prev) => (prev + 1) % beatCount);
      setTick((prev) => prev + 1);
    }, beatDurationMs);
    return () => clearInterval(id);
  }, [beatCount, beatDurationMs, reduced]);

  return { beat, tick };
};

/**
 * Crisp floating reward / confirmation badge rising from a clicked UI control.
 * Zero heavy shadows or glowing halos.
 */
export const FloatingRewardBadge = ({
  x,
  y,
  label,
  bg = "#F59E0B",
  textColor = "#090A0F",
  w = 72,
  h = 20,
  triggerKey,
  show = true,
  reduced = false,
}) => {
  if (!show) return null;
  return (
    <motion.g
      key={triggerKey}
      initial={reduced ? { opacity: 1, y } : { opacity: 0, y: y + 10, scale: 0.88 }}
      animate={
        reduced
          ? { opacity: 1, y }
          : { opacity: [0, 1, 1, 0.96], y: [y + 10, y - 4, y - 10, y - 12], scale: [0.88, 1.04, 1, 1] }
      }
      transition={reduced ? undefined : { duration: 1.05, ease: EASE_EXPO }}
      pointerEvents="none"
    >
      <rect x={x} y={0} width={w} height={h} rx={h / 2} fill={bg} />
      <text
        x={x + w / 2}
        y={h / 2 + 3.1}
        textAnchor="middle"
        fill={textColor}
        fontSize="7.4"
        fontFamily={FONT_MONO}
        fontWeight="700"
      >
        {label}
      </text>
    </motion.g>
  );
};
