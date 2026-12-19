import React, { useState, useEffect, useCallback, memo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  SPRING_TILT,
  STAGE_CENTER_X,
  STAGE_CENTER_Y,
  STAGE_H,
  STAGE_W,
  TRANSITION_SCENE,
} from "./tokens/motionTokens";
import { AUTO_SWITCH_MS, HERO_SCENES } from "./tokens/sceneRegistry";
import { useTheme } from "../../context/ThemeContext";
import GistexMotionScene from "./scenes/GistexMotionScene";
import DevToolsMotionScene from "./scenes/DevToolsMotionScene";
import CoffeeLabsMotionScene from "./scenes/CoffeeLabsMotionScene";
import GrowthMotionScene from "./scenes/GrowthMotionScene";
import Agents3DMotionScene from "./scenes/Agents3DMotionScene";
import PosMotionScene from "./scenes/PosMotionScene";
import NusantaraMotionScene from "./scenes/NusantaraMotionScene";
import NovaDeskMotionScene from "./scenes/NovaDeskMotionScene";

const SCENE_COMPONENTS = {
  gistex: GistexMotionScene,
  devtools: DevToolsMotionScene,
  coffee: CoffeeLabsMotionScene,
  growth: GrowthMotionScene,
  agents3d: Agents3DMotionScene,
  pos: PosMotionScene,
  nusantara: NusantaraMotionScene,
  novadesk: NovaDeskMotionScene,
};

const HeroMotionStage = () => {
  const prefersReduced = useReducedMotion();
  const { isLight } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [progressKey, setProgressKey] = useState(0);

  const selectScene = useCallback((nextIdx) => {
    setActiveIdx(((nextIdx % HERO_SCENES.length) + HERO_SCENES.length) % HERO_SCENES.length);
    setProgressKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReduced) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SCENES.length);
      setProgressKey((k) => k + 1);
    }, AUTO_SWITCH_MS);
    return () => clearInterval(timer);
  }, [isPaused, prefersReduced]);

  const handlePointerMove = useCallback(
    (e) => {
      if (prefersReduced) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: nx * 16, y: ny * 11 });
    },
    [prefersReduced]
  );

  const handlePointerLeave = useCallback(() => {
    setIsPaused(false);
    setTilt({ x: 0, y: 0 });
  }, []);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        selectScene(activeIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        selectScene(activeIdx - 1);
      }
    },
    [activeIdx, selectScene]
  );

  const current = HERO_SCENES[activeIdx];
  const ActiveScene = SCENE_COMPONENTS[current.id] || GistexMotionScene;

  return (
    <div
      className="relative w-full max-w-[540px] lg:max-w-[580px] xl:max-w-[650px] flex flex-col items-center justify-center select-none focus:outline-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onBlur={handlePointerLeave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Interactive showcase of 8 production systems"
    >
      {/* Completely frameless floating motion stage (NO enclosing card/box) */}
      <div className="w-full aspect-[680/480] relative flex items-center justify-center">
        <svg
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Theme-aware realistic studio shadows on main hero window/phones ONLY */}
            <filter
              id="hmWindowShadow"
              x="-14%"
              y="-12%"
              width="128%"
              height="134%"
            >
              {isLight ? (
                <>
                  <feDropShadow
                    dx="0"
                    dy="18"
                    stdDeviation="18"
                    floodColor="#0F172A"
                    floodOpacity="0.14"
                  />
                  <feDropShadow
                    dx="0"
                    dy="3"
                    stdDeviation="4"
                    floodColor="#0F172A"
                    floodOpacity="0.06"
                  />
                </>
              ) : (
                <feDropShadow
                  dx="0"
                  dy="16"
                  stdDeviation="14"
                  floodColor="#000000"
                  floodOpacity="0.46"
                />
              )}
            </filter>
            <filter
              id="hmPhoneShadow"
              x="-18%"
              y="-14%"
              width="136%"
              height="136%"
            >
              {isLight ? (
                <>
                  <feDropShadow
                    dx="0"
                    dy="18"
                    stdDeviation="16"
                    floodColor="#0F172A"
                    floodOpacity="0.14"
                  />
                  <feDropShadow
                    dx="0"
                    dy="3"
                    stdDeviation="4"
                    floodColor="#0F172A"
                    floodOpacity="0.06"
                  />
                </>
              ) : (
                <feDropShadow
                  dx="0"
                  dy="16"
                  stdDeviation="13"
                  floodColor="#000000"
                  floodOpacity="0.48"
                />
              )}
            </filter>
          </defs>

          {/* Whisper-thin dashed orbital reference ellipse */}
          <motion.ellipse
            cx={STAGE_CENTER_X}
            cy={STAGE_CENTER_Y}
            rx={292}
            ry={184}
            transform={`rotate(-7 ${STAGE_CENTER_X} ${STAGE_CENTER_Y})`}
            stroke={isLight ? "#0F172A" : "#FFFFFF"}
            strokeOpacity={isLight ? "0.14" : "0.09"}
            strokeWidth="1"
            strokeDasharray="5 9"
            animate={
              prefersReduced ? undefined : { x: tilt.x * -0.25, y: tilt.y * -0.25 }
            }
            transition={SPRING_TILT}
          />

          <motion.g
            animate={
              prefersReduced ? undefined : { x: tilt.x * 0.42, y: tilt.y * 0.42 }
            }
            transition={SPRING_TILT}
          >
            <AnimatePresence mode="wait">
              <motion.g
                key={current.id}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 18, scale: 0.95 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: -14, scale: 0.97 }
                }
                transition={TRANSITION_SCENE}
                style={{
                  originX: `${STAGE_CENTER_X}px`,
                  originY: `${STAGE_CENTER_Y}px`,
                }}
              >
                <ActiveScene reduced={Boolean(prefersReduced)} />
              </motion.g>
            </AnimatePresence>
          </motion.g>
        </svg>
      </div>

      {/* Minimal Caption & Interactive Controls Directly Beneath Stage */}
      <div className="mt-2 w-full flex flex-col items-center gap-2.5 text-center px-2">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
          <span className="text-[#F4F4F6] font-semibold">{current.title}</span>
          <span className="text-[#F59E0B]">·</span>
          <span className="text-[#B4B9C7]">{current.metric}</span>
        </div>

        <div className="flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => selectScene(activeIdx - 1)}
            aria-label="Previous project animation"
            className="w-8 h-8 rounded-full bg-[#11131B] border border-white/15 hover:border-[#F59E0B] text-[#B4B9C7] hover:text-[#F4F4F6] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Project preview animations"
          >
            {HERO_SCENES.map((scene, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={scene.title}
                  title={`${scene.title} (${scene.platform})`}
                  onClick={() => selectScene(idx)}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-[width,background-color] duration-200 cursor-pointer ${
                    active
                      ? "w-8 bg-white/25"
                      : "w-2 bg-white/25 hover:bg-white/55"
                  }`}
                >
                  {active && (
                    <motion.span
                      key={`${scene.id}-${progressKey}-${isPaused ? "p" : "r"}`}
                      className="absolute inset-y-0 left-0 bg-[#F59E0B] rounded-full"
                      initial={{ width: prefersReduced || isPaused ? "100%" : "0%" }}
                      animate={{ width: "100%" }}
                      transition={
                        prefersReduced || isPaused
                          ? { duration: 0 }
                          : { duration: AUTO_SWITCH_MS / 1000, ease: "linear" }
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => selectScene(activeIdx + 1)}
            aria-label="Next project animation"
            className="w-8 h-8 rounded-full bg-[#11131B] border border-white/15 hover:border-[#F59E0B] text-[#B4B9C7] hover:text-[#F4F4F6] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(HeroMotionStage);
